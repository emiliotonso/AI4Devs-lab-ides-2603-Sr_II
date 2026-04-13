import express, { Request, Response, NextFunction } from 'express'
import request from 'supertest'
import * as path from 'path'
import * as fs from 'fs'
import multer from 'multer'
import { PrismaClient as TestPrismaClient } from '../../../../../../generated/prisma-test-client'
import { PrismaClient } from '@prisma/client'
import { PrismaCandidateRepository } from '@contexts/candidate/infrastructure/persistence/prisma-candidate.repository'
import { CreateCandidateUseCase } from '@contexts/candidate/application/create-candidate/create-candidate.use-case'
import { CandidateController } from '@contexts/candidate/infrastructure/http/candidate.controller'
import { createCandidateRouter } from '@contexts/candidate/infrastructure/http/candidate.router'

const testPrisma = new TestPrismaClient({
  datasources: { db: { url: process.env.TEST_DATABASE_URL! } },
})
const prisma = testPrisma as unknown as PrismaClient
const repository = new PrismaCandidateRepository(prisma)
const useCase = new CreateCandidateUseCase(repository)
const controller = new CandidateController(useCase)

function buildApp() {
  const app = express()
  app.use(express.json())
  app.use('/candidates', createCandidateRouter(controller))
  // Error handler for tests (mirrors task-10 global handler)
  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      if (err instanceof multer.MulterError) {
        res.status(400).json({ error: err.message })
        return
      }
      if (err instanceof Error && err.message === 'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.') {
        res.status(400).json({ error: err.message })
        return
      }
      const e = err as { status?: number; message?: string; details?: unknown }
      const status = e.status ?? 500
      res.status(status).json({ error: e.message ?? 'Error', details: e.details })
    }
  )
  return app
}

const app = buildApp()

beforeEach(async () => {
  await (testPrisma as any).workExperience.deleteMany()
  await (testPrisma as any).education.deleteMany()
  await (testPrisma as any).candidate.deleteMany()
})

afterAll(async () => {
  await testPrisma.$disconnect()
})

describe('POST /candidates', () => {
  const validBody = {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane@example.com',
  }

  it('returns 201 with candidate JSON when body is valid (no CV)', async () => {
    const res = await request(app).post('/candidates').send(validBody)

    expect(res.status).toBe(201)
    expect(res.body.email).toBe('jane@example.com')
    expect(res.body.id).toBeGreaterThan(0)
    expect(res.body.education).toEqual([])
    expect(res.body.workExperience).toEqual([])
  })

  it('returns 400 when email is missing', async () => {
    const res = await request(app)
      .post('/candidates')
      .send({ firstName: 'Jane', lastName: 'Doe' })

    expect(res.status).toBe(400)
    expect(res.body.details).toBeDefined()
  })

  it('returns 400 when firstName is empty', async () => {
    const res = await request(app)
      .post('/candidates')
      .send({ ...validBody, firstName: '' })

    expect(res.status).toBe(400)
  })

  it('returns 422 when email already exists (duplicate)', async () => {
    await request(app).post('/candidates').send(validBody)
    const res = await request(app).post('/candidates').send(validBody)

    expect(res.status).toBe(422)
    expect(res.body.error).toContain('email')
  })

  it('returns 201 with education and workExperience in response', async () => {
    const body = {
      ...validBody,
      education: [
        { institution: 'MIT', title: 'CS', startDate: '2020-01-01' },
      ],
      workExperience: [
        { company: 'Acme', position: 'Dev', startDate: '2021-06-01' },
      ],
    }

    const res = await request(app).post('/candidates').send(body)

    expect(res.status).toBe(201)
    expect(res.body.education).toHaveLength(1)
    expect(res.body.education[0].institution).toBe('MIT')
    expect(res.body.workExperience).toHaveLength(1)
    expect(res.body.workExperience[0].company).toBe('Acme')
  })

  it('returns 422 when education endDate is before startDate', async () => {
    const body = {
      ...validBody,
      education: [
        {
          institution: 'MIT',
          title: 'CS',
          startDate: '2022-01-01',
          endDate: '2020-01-01',
        },
      ],
    }

    const res = await request(app).post('/candidates').send(body)

    expect(res.status).toBe(422)
  })

  it('returns 400 when CV file has invalid mime type', async () => {
    const fakeTextFile = Buffer.from('not a pdf')

    const res = await request(app)
      .post('/candidates')
      .field('firstName', 'Jane')
      .field('lastName', 'Doe')
      .field('email', 'jane2@example.com')
      .attach('cv', fakeTextFile, { filename: 'test.txt', contentType: 'text/plain' })

    expect(res.status).toBe(400)
  })

  it('returns 201 with cvFilePath when valid PDF is uploaded', async () => {
    const fakePdf = Buffer.from('%PDF-1.4 fake content')
    const uploadsDir = path.join(process.cwd(), 'uploads')
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true })
    }

    const res = await request(app)
      .post('/candidates')
      .field('firstName', 'Jane')
      .field('lastName', 'Doe')
      .field('email', 'jane3@example.com')
      .attach('cv', fakePdf, { filename: 'resume.pdf', contentType: 'application/pdf' })

    expect(res.status).toBe(201)
    expect(res.body.cvFilePath).toBeTruthy()

    // Clean up uploaded file
    if (res.body.cvFilePath && fs.existsSync(res.body.cvFilePath)) {
      fs.unlinkSync(res.body.cvFilePath)
    }
  })
})
