import { Either, left, right } from '@modules/shared/domain/either'
import { Maybe, isJust } from '@modules/shared/domain/maybe'
import { FvDate } from '@modules/shared/domain/fv-date'

type EducationProps = {
  readonly institution: string
  readonly title: string
  readonly startDate: FvDate
  readonly endDate: Maybe<FvDate>
}

export class Education {
  private constructor(private readonly props: EducationProps) {}

  static create(props: EducationProps): Either<string, Education> {
    if (props.institution.trim().length === 0) {
      return left('La institución es requerida')
    }
    if (props.title.trim().length === 0) {
      return left('El título es requerido')
    }
    if (isJust(props.endDate) && !props.endDate.value.isAfter(props.startDate)) {
      return left('La fecha de fin debe ser posterior a la fecha de inicio')
    }
    return right(new Education(props))
  }

  get institution(): string { return this.props.institution }
  get title(): string { return this.props.title }
  get startDate(): FvDate { return this.props.startDate }
  get endDate(): Maybe<FvDate> { return this.props.endDate }
}
