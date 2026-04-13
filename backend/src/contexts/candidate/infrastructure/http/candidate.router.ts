import { Router } from 'express'
import { CandidateController } from './candidate.controller'
import { uploadCv } from './upload-cv.middleware'
import { validateRequest } from './validate-request.middleware'
import { CreateCandidateSchema } from './candidate.schema'

export const createCandidateRouter = (controller: CandidateController): Router => {
  const router = Router()
  router.get('/stats', controller.stats)
  router.post('/', uploadCv, validateRequest(CreateCandidateSchema), controller.create)
  return router
}
