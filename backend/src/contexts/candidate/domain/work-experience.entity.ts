import { Either, left, right } from '@modules/shared/domain/either'
import { Maybe, isJust } from '@modules/shared/domain/maybe'
import { FvDate } from '@modules/shared/domain/fv-date'

type WorkExperienceProps = {
  readonly company: string
  readonly position: string
  readonly description: Maybe<string>
  readonly startDate: FvDate
  readonly endDate: Maybe<FvDate>
}

export class WorkExperience {
  private constructor(private readonly props: WorkExperienceProps) {}

  static create(props: WorkExperienceProps): Either<string, WorkExperience> {
    if (props.company.trim().length === 0) {
      return left('La empresa es requerida')
    }
    if (props.position.trim().length === 0) {
      return left('El cargo es requerido')
    }
    if (isJust(props.endDate) && !props.endDate.value.isAfter(props.startDate)) {
      return left('La fecha de fin debe ser posterior a la fecha de inicio')
    }
    return right(new WorkExperience(props))
  }

  get company(): string { return this.props.company }
  get position(): string { return this.props.position }
  get description(): Maybe<string> { return this.props.description }
  get startDate(): FvDate { return this.props.startDate }
  get endDate(): Maybe<FvDate> { return this.props.endDate }
}
