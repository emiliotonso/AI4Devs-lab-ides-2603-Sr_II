import { Request, Response, NextFunction } from 'express'
import { CreateCandidateUseCase } from '@contexts/candidate/application/create-candidate/create-candidate.use-case'
import { CreateCandidateCommand } from '@contexts/candidate/application/create-candidate/create-candidate.command'
import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { isLeft, isRight } from '@modules/shared/domain/either'

function toCandidateResponse(candidate: Candidate): object {
  return {
    id: candidate.id._tag === 'Just' ? candidate.id.value.value : null,
    firstName: candidate.firstName,
    lastName: candidate.lastName,
    email: candidate.email.value,
    phone: candidate.phone._tag === 'Just' ? candidate.phone.value : null,
    address: candidate.address._tag === 'Just' ? candidate.address.value : null,
    cvFilePath:
      candidate.cvFilePath._tag === 'Just' ? candidate.cvFilePath.value : null,
    education: candidate.education.map((e) => ({
      institution: e.institution,
      title: e.title,
      startDate: e.startDate.toISOString(),
      endDate: e.endDate._tag === 'Just' ? e.endDate.value.toISOString() : null,
    })),
    workExperience: candidate.workExperience.map((w) => ({
      company: w.company,
      position: w.position,
      description:
        w.description._tag === 'Just' ? w.description.value : null,
      startDate: w.startDate.toISOString(),
      endDate: w.endDate._tag === 'Just' ? w.endDate.value.toISOString() : null,
    })),
  }
}

export class CandidateController {
  constructor(
    private readonly useCase: CreateCandidateUseCase,
    private readonly repository: { count(): Promise<number> }
  ) {}

  stats = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const totalCandidates = await this.repository.count()
      res.json({ totalCandidates })
    } catch (err) {
      next(err)
    }
  }

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const command: CreateCandidateCommand = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      cvFilePath: req.file?.path,
      education: req.body.education ?? [],
      workExperience: req.body.workExperience ?? [],
    }
    const result = await this.useCase.execute(command)
    if (isLeft(result)) {
      next({ status: 422, message: result.left })
      return
    }
    res.status(201).json(toCandidateResponse(result.right))
  }
}
