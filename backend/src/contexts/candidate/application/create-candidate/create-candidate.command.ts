export type CreateCandidateCommand = {
  readonly firstName: string
  readonly lastName: string
  readonly email: string
  readonly phone: string | undefined
  readonly address: string | undefined
  readonly cvFilePath: string | undefined
  readonly education: ReadonlyArray<{
    readonly institution: string
    readonly title: string
    readonly startDate: string
    readonly endDate?: string
  }>
  readonly workExperience: ReadonlyArray<{
    readonly company: string
    readonly position: string
    readonly description?: string
    readonly startDate: string
    readonly endDate?: string
  }>
}
