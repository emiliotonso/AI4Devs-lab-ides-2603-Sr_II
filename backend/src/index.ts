import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import { prismaClient } from '@modules/database/prisma.client'
import { PrismaCandidateRepository } from '@contexts/candidate/infrastructure/persistence/prisma-candidate.repository'
import { CreateCandidateUseCase } from '@contexts/candidate/application/create-candidate/create-candidate.use-case'
import { CandidateController } from '@contexts/candidate/infrastructure/http/candidate.controller'
import { createCandidateRouter } from '@contexts/candidate/infrastructure/http/candidate.router'
import { errorHandler } from '@modules/shared/infrastructure/error-handler.middleware'

dotenv.config()

export const app = express()

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))

// Smoke test
app.get('/', (_req, res) => {
  res.send('Hola LTI!')
})

// Composition root
const repository = new PrismaCandidateRepository(prismaClient)
const useCase = new CreateCandidateUseCase(repository)
const controller = new CandidateController(useCase, repository)
const candidateRouter = createCandidateRouter(controller)

app.use('/candidates', candidateRouter)

// Global error handler — must be last
app.use(errorHandler)

const port = process.env.PORT ?? 3010

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
  })
}
