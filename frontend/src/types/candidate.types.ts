export type EducationFormEntry = {
  institution: string
  title: string
  startDate: string
  endDate?: string
}

export type WorkExperienceFormEntry = {
  company: string
  position: string
  description?: string
  startDate: string
  endDate?: string
}

export type AddCandidateFormValues = {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  cv?: FileList
  education: EducationFormEntry[]
  workExperience: WorkExperienceFormEntry[]
}

export type CreateCandidateFormData = {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  education: EducationFormEntry[]
  workExperience: WorkExperienceFormEntry[]
}

export type CandidateEducationResponse = {
  institution: string
  title: string
  startDate: string
  endDate: string | null
}

export type CandidateWorkExperienceResponse = {
  company: string
  position: string
  description: string | null
  startDate: string
  endDate: string | null
}

export type CandidateResponse = {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string | null
  address: string | null
  cvFilePath: string | null
  education: CandidateEducationResponse[]
  workExperience: CandidateWorkExperienceResponse[]
}

export type ApiError = {
  error: string
  details?: Record<string, unknown>
}

// Minimal Either for frontend (avoids importing backend module)
export type Left<L> = { _tag: 'Left'; left: L }
export type Right<R> = { _tag: 'Right'; right: R }
export type Either<L, R> = Left<L> | Right<R>

export function left<L>(value: L): Left<L> {
  return { _tag: 'Left', left: value }
}
export function right<R>(value: R): Right<R> {
  return { _tag: 'Right', right: value }
}
export function isLeft<L, R>(e: Either<L, R>): e is Left<L> {
  return e._tag === 'Left'
}
export function isRight<L, R>(e: Either<L, R>): e is Right<R> {
  return e._tag === 'Right'
}
