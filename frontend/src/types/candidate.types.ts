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
