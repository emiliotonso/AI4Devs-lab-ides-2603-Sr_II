import { PrismaClient as TestPrismaClient } from '../../../../../generated/prisma-test-client'
import { PrismaClient } from '@prisma/client'
import { PrismaCandidateRepository } from '@contexts/candidate/infrastructure/persistence/prisma-candidate.repository'
import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { Email } from '@contexts/candidate/domain/email.value-object'
import { Education } from '@contexts/candidate/domain/education.entity'
import { WorkExperience } from '@contexts/candidate/domain/work-experience.entity'
import { FvDate } from '@modules/shared/domain/fv-date'
import { just, nothing, fromNullable } from '@modules/shared/domain/maybe'
import { isRight, isLeft } from '@modules/shared/domain/either'

// The SQLite test client is structurally identical to the PostgreSQL client
const testPrisma = new TestPrismaClient({
  datasources: { db: { url: process.env.TEST_DATABASE_URL! } },
})

// Cast is safe: SQLite client is structurally compatible with PostgreSQL client
const prisma = testPrisma as unknown as PrismaClient

const repo = new PrismaCandidateRepository(prisma)

function makeEmail(raw: string): Email {
  const r = Email.of(raw)
  if (!isRight(r)) throw new Error(`Invalid email in test: ${raw}`)
  return r.right
}

function makeDate(raw: string): FvDate {
  const r = FvDate.of(raw)
  if (!isRight(r)) throw new Error(`Invalid date in test: ${raw}`)
  return r.right
}

function makeValidCandidate(email: string): Candidate {
  const r = Candidate.create({
    firstName: 'Jane',
    lastName: 'Doe',
    email: makeEmail(email),
    phone: nothing(),
    address: nothing(),
    cvFilePath: nothing(),
    education: [],
    workExperience: [],
  })
  if (!isRight(r)) throw new Error('Could not create test candidate')
  return r.right
}

beforeEach(async () => {
  // Clean tables in dependency order (children first)
  await (testPrisma as any).workExperience.deleteMany()
  await (testPrisma as any).education.deleteMany()
  await (testPrisma as any).candidate.deleteMany()
})

afterAll(async () => {
  await testPrisma.$disconnect()
})

describe('PrismaCandidateRepository', () => {
  it('save with valid candidate returns Right with Just<CandidateId>', async () => {
    const candidate = makeValidCandidate('jane@example.com')

    const result = await repo.save(candidate)

    expect(isRight(result)).toBe(true)
    if (isRight(result)) {
      expect(result.right.id._tag).toBe('Just')
      if (result.right.id._tag === 'Just') {
        expect(result.right.id.value.value).toBeGreaterThan(0)
      }
      expect(result.right.firstName).toBe('Jane')
      expect(result.right.email.value).toBe('jane@example.com')
    }
  })

  it('save persists education and work experience relations', async () => {
    const startDate = makeDate('2020-01-01')
    const endDate = makeDate('2022-12-31')

    const eduResult = Education.create({
      institution: 'MIT',
      title: 'Computer Science',
      startDate,
      endDate: just(endDate),
    })
    const workResult = WorkExperience.create({
      company: 'Acme',
      position: 'Engineer',
      description: fromNullable('Backend development'),
      startDate,
      endDate: nothing(),
    })

    if (!isRight(eduResult) || !isRight(workResult)) {
      throw new Error('Could not build test entities')
    }

    const candidate = Candidate.create({
      firstName: 'John',
      lastName: 'Smith',
      email: makeEmail('john@example.com'),
      phone: nothing(),
      address: nothing(),
      cvFilePath: nothing(),
      education: [eduResult.right],
      workExperience: [workResult.right],
    })

    if (!isRight(candidate)) throw new Error('Could not create candidate')

    const result = await repo.save(candidate.right)

    expect(isRight(result)).toBe(true)
    if (isRight(result)) {
      expect(result.right.education).toHaveLength(1)
      expect(result.right.education[0].institution).toBe('MIT')
      expect(result.right.education[0].endDate._tag).toBe('Just')

      expect(result.right.workExperience).toHaveLength(1)
      expect(result.right.workExperience[0].company).toBe('Acme')
      expect(result.right.workExperience[0].endDate._tag).toBe('Nothing')
    }
  })

  it('save with optional cv (Nothing) persists cvFilePath as null in DB', async () => {
    const candidate = makeValidCandidate('noCv@example.com')

    const result = await repo.save(candidate)

    expect(isRight(result)).toBe(true)
    if (isRight(result)) {
      expect(result.right.cvFilePath._tag).toBe('Nothing')
    }

    // Verify directly in DB
    const record = await (testPrisma as any).candidate.findUnique({
      where: { email: 'nocv@example.com' },
    })
    expect(record?.cvFilePath).toBeNull()
  })

  it('save with duplicate email returns Left without throwing', async () => {
    const c1 = makeValidCandidate('dup@example.com')
    const c2 = makeValidCandidate('dup@example.com')

    await repo.save(c1)
    const result = await repo.save(c2)

    expect(isLeft(result)).toBe(true)
    if (isLeft(result)) {
      expect(result.left).toBe('El email ya está registrado')
    }
  })

  it('toDomain restores education and workExperience as domain entities', async () => {
    const startDate = makeDate('2019-06-01')

    const eduResult = Education.create({
      institution: 'Stanford',
      title: 'MBA',
      startDate,
      endDate: nothing(),
    })

    if (!isRight(eduResult)) throw new Error('Could not create education')

    const candidate = Candidate.create({
      firstName: 'Alice',
      lastName: 'Wonder',
      email: makeEmail('alice@example.com'),
      phone: nothing(),
      address: nothing(),
      cvFilePath: nothing(),
      education: [eduResult.right],
      workExperience: [],
    })

    if (!isRight(candidate)) throw new Error('Could not create candidate')

    const result = await repo.save(candidate.right)

    expect(isRight(result)).toBe(true)
    if (isRight(result)) {
      const savedEdu = result.right.education[0]
      expect(savedEdu).toBeInstanceOf(Education)
      expect(savedEdu.institution).toBe('Stanford')
      expect(savedEdu.title).toBe('MBA')
      expect(savedEdu.startDate.toISOString()).toContain('2019-06-01')
    }
  })
})
