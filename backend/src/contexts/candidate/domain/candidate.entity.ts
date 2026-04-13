import { Either, left, right } from '@modules/shared/domain/either'
import { Maybe, nothing } from '@modules/shared/domain/maybe'
import { CandidateId } from './candidate-id.value-object'
import { Email } from './email.value-object'
import { Education } from './education.entity'
import { WorkExperience } from './work-experience.entity'

type CandidateProps = {
  readonly id: Maybe<CandidateId>
  readonly firstName: string
  readonly lastName: string
  readonly email: Email
  readonly phone: Maybe<string>
  readonly address: Maybe<string>
  readonly cvFilePath: Maybe<string>
  readonly education: readonly Education[]
  readonly workExperience: readonly WorkExperience[]
}

export class Candidate {
  private constructor(private readonly props: CandidateProps) {}

  static create(props: Omit<CandidateProps, 'id'>): Either<string, Candidate> {
    if (props.firstName.trim().length === 0) {
      return left('El nombre es requerido')
    }
    if (props.lastName.trim().length === 0) {
      return left('El apellido es requerido')
    }
    return right(new Candidate({ ...props, id: nothing() }))
  }

  /**
   * Reconstituye un Candidate desde persistencia (con id asignado).
   * No re-valida invariantes ya garantizados por la BD.
   */
  static reconstitute(props: CandidateProps): Candidate {
    return new Candidate(props)
  }

  get id(): Maybe<CandidateId> { return this.props.id }
  get firstName(): string { return this.props.firstName }
  get lastName(): string { return this.props.lastName }
  get email(): Email { return this.props.email }
  get phone(): Maybe<string> { return this.props.phone }
  get address(): Maybe<string> { return this.props.address }
  get cvFilePath(): Maybe<string> { return this.props.cvFilePath }
  get education(): readonly Education[] { return this.props.education }
  get workExperience(): readonly WorkExperience[] { return this.props.workExperience }
}
