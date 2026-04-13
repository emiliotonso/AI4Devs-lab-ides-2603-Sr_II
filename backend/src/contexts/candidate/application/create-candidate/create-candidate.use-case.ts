import { Either, left, right, isLeft } from '@modules/shared/domain/either'
import { Maybe, fromNullable, just, nothing } from '@modules/shared/domain/maybe'
import { FvDate } from '@modules/shared/domain/fv-date'
import { Email } from '@contexts/candidate/domain/email.value-object'
import { Education } from '@contexts/candidate/domain/education.entity'
import { WorkExperience } from '@contexts/candidate/domain/work-experience.entity'
import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { CandidateRepository } from '@contexts/candidate/domain/candidate.repository'
import { CreateCandidateCommand } from './create-candidate.command'

export class CreateCandidateUseCase {
  constructor(private readonly repository: CandidateRepository) {}

  async execute(command: CreateCandidateCommand): Promise<Either<string, Candidate>> {
    const emailResult = Email.of(command.email)
    if (isLeft(emailResult)) return emailResult

    const educationResult = this.buildEducation(command)
    if (isLeft(educationResult)) return educationResult

    const workExperienceResult = this.buildWorkExperience(command)
    if (isLeft(workExperienceResult)) return workExperienceResult

    const candidateResult = Candidate.create({
      firstName:      command.firstName,
      lastName:       command.lastName,
      email:          emailResult.right,
      phone:          fromNullable(command.phone),
      address:        fromNullable(command.address),
      cvFilePath:     fromNullable(command.cvFilePath),
      education:      educationResult.right,
      workExperience: workExperienceResult.right,
    })
    if (isLeft(candidateResult)) return candidateResult

    return this.repository.save(candidateResult.right)
  }

  private buildEducation(command: CreateCandidateCommand): Either<string, Education[]> {
    const items: Education[] = []

    for (const raw of command.education) {
      const startResult = FvDate.of(raw.startDate)
      if (isLeft(startResult)) return left(`Educación — startDate inválida: ${startResult.left}`)

      let endDate: Maybe<FvDate>
      if (raw.endDate !== undefined) {
        const endResult = FvDate.of(raw.endDate)
        if (isLeft(endResult)) return left(`Educación — endDate inválida: ${endResult.left}`)
        endDate = just(endResult.right)
      } else {
        endDate = nothing()
      }

      const educationResult = Education.create({
        institution: raw.institution,
        title:       raw.title,
        startDate:   startResult.right,
        endDate,
      })
      if (isLeft(educationResult)) return educationResult
      items.push(educationResult.right)
    }

    return right(items)
  }

  private buildWorkExperience(command: CreateCandidateCommand): Either<string, WorkExperience[]> {
    const items: WorkExperience[] = []

    for (const raw of command.workExperience) {
      const startResult = FvDate.of(raw.startDate)
      if (isLeft(startResult)) return left(`Experiencia — startDate inválida: ${startResult.left}`)

      let endDate: Maybe<FvDate>
      if (raw.endDate !== undefined) {
        const endResult = FvDate.of(raw.endDate)
        if (isLeft(endResult)) return left(`Experiencia — endDate inválida: ${endResult.left}`)
        endDate = just(endResult.right)
      } else {
        endDate = nothing()
      }

      const expResult = WorkExperience.create({
        company:     raw.company,
        position:    raw.position,
        description: fromNullable(raw.description),
        startDate:   startResult.right,
        endDate,
      })
      if (isLeft(expResult)) return expResult
      items.push(expResult.right)
    }

    return right(items)
  }
}
