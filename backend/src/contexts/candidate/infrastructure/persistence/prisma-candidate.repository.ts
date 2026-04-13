import { PrismaClient } from '@prisma/client'
import type {
  Candidate as PrismaCandidate,
  Education as PrismaEducation,
  WorkExperience as PrismaWorkExperience,
} from '@prisma/client'
import { Either, left, right } from '@modules/shared/domain/either'
import { Maybe, just, nothing, fromNullable } from '@modules/shared/domain/maybe'
import { FvDate } from '@modules/shared/domain/fv-date'
import { isRight } from '@modules/shared/domain/either'
import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { CandidateId } from '@contexts/candidate/domain/candidate-id.value-object'
import { Email } from '@contexts/candidate/domain/email.value-object'
import { Education } from '@contexts/candidate/domain/education.entity'
import { WorkExperience } from '@contexts/candidate/domain/work-experience.entity'
import { CandidateRepository } from '@contexts/candidate/domain/candidate.repository'

type PrismaRecord = PrismaCandidate & {
  education: PrismaEducation[]
  workExperience: PrismaWorkExperience[]
}

export class PrismaCandidateRepository implements CandidateRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async save(candidate: Candidate): Promise<Either<string, Candidate>> {
    const data = this.toPersistence(candidate)
    try {
      const record = await this.prisma.candidate.create({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          cvFilePath: data.cvFilePath,
          education: {
            createMany: { data: data.education },
          },
          workExperience: {
            createMany: { data: data.workExperience },
          },
        },
        include: {
          education: true,
          workExperience: true,
        },
      })
      return this.toDomain(record)
    } catch (err) {
      if (
        err instanceof Error &&
        'code' in err &&
        (err as { code: string }).code === 'P2002'
      ) {
        return left('El email ya está registrado')
      }
      throw err
    }
  }

  async count(): Promise<number> {
    return this.prisma.candidate.count()
  }

  private toPersistence(candidate: Candidate): {
    firstName: string
    lastName: string
    email: string
    phone: string | null
    address: string | null
    cvFilePath: string | null
    education: { institution: string; title: string; startDate: Date; endDate: Date | null }[]
    workExperience: { company: string; position: string; description: string | null; startDate: Date; endDate: Date | null }[]
  } {
    return {
      firstName: candidate.firstName,
      lastName: candidate.lastName,
      email: candidate.email.value,
      phone: candidate.phone._tag === 'Just' ? candidate.phone.value : null,
      address: candidate.address._tag === 'Just' ? candidate.address.value : null,
      cvFilePath: candidate.cvFilePath._tag === 'Just' ? candidate.cvFilePath.value : null,
      education: candidate.education.map((e) => ({
        institution: e.institution,
        title: e.title,
        startDate: e.startDate.toDate(),
        endDate: e.endDate._tag === 'Just' ? e.endDate.value.toDate() : null,
      })),
      workExperience: candidate.workExperience.map((w) => ({
        company: w.company,
        position: w.position,
        description: w.description._tag === 'Just' ? w.description.value : null,
        startDate: w.startDate.toDate(),
        endDate: w.endDate._tag === 'Just' ? w.endDate.value.toDate() : null,
      })),
    }
  }

  private toDomain(record: PrismaRecord): Either<string, Candidate> {
    const emailResult = Email.of(record.email)
    if (!isRight(emailResult)) return left(emailResult.left)

    const idResult = CandidateId.of(record.id)
    if (!isRight(idResult)) return left(idResult.left)

    const educationResults = record.education.map((e) => {
      const startResult = FvDate.of(e.startDate)
      if (!isRight(startResult)) return left(startResult.left)

      let endDate: Maybe<FvDate>
      if (e.endDate !== null) {
        const endResult = FvDate.of(e.endDate)
        if (!isRight(endResult)) return left(endResult.left)
        endDate = just(endResult.right)
      } else {
        endDate = nothing()
      }

      return Education.create({
        institution: e.institution,
        title: e.title,
        startDate: startResult.right,
        endDate,
      })
    })

    for (const r of educationResults) {
      if (!isRight(r)) return left(r.left)
    }

    const workExperienceResults = record.workExperience.map((w) => {
      const startResult = FvDate.of(w.startDate)
      if (!isRight(startResult)) return left(startResult.left)

      let endDate: Maybe<FvDate>
      if (w.endDate !== null) {
        const endResult = FvDate.of(w.endDate)
        if (!isRight(endResult)) return left(endResult.left)
        endDate = just(endResult.right)
      } else {
        endDate = nothing()
      }

      return WorkExperience.create({
        company: w.company,
        position: w.position,
        description: fromNullable(w.description),
        startDate: startResult.right,
        endDate,
      })
    })

    for (const r of workExperienceResults) {
      if (!isRight(r)) return left(r.left)
    }

    const education = educationResults.map((r) => (r as { _tag: 'Right'; right: Education }).right)
    const workExperience = workExperienceResults.map((r) => (r as { _tag: 'Right'; right: WorkExperience }).right)

    return right(
      Candidate.reconstitute({
        id: just(idResult.right),
        firstName: record.firstName,
        lastName: record.lastName,
        email: emailResult.right,
        phone: fromNullable(record.phone),
        address: fromNullable(record.address),
        cvFilePath: fromNullable(record.cvFilePath),
        education,
        workExperience,
      })
    )
  }
}
