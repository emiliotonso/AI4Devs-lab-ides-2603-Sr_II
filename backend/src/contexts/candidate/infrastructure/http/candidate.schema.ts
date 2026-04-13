import { z } from 'zod'

function parseJsonArray(value: unknown): unknown {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value)
    } catch {
      return value
    }
  }
  return value
}

const dateString = z.string().min(1, 'La fecha es requerida')

const EducationSchema = z.object({
  institution: z.string().min(1, 'La institución es requerida'),
  title: z.string().min(1, 'El título es requerido'),
  startDate: dateString,
  endDate: z.string().optional(),
})

const WorkExperienceSchema = z.object({
  company: z.string().min(1, 'La empresa es requerida'),
  position: z.string().min(1, 'El cargo es requerido'),
  description: z.string().optional(),
  startDate: dateString,
  endDate: z.string().optional(),
})

export const CreateCandidateSchema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido'),
  lastName: z.string().min(1, 'El apellido es requerido'),
  email: z.string().email('Formato de email inválido'),
  phone: z.string().optional(),
  address: z.string().optional(),
  education: z
    .preprocess(parseJsonArray, z.array(EducationSchema))
    .optional()
    .default([]),
  workExperience: z
    .preprocess(parseJsonArray, z.array(WorkExperienceSchema))
    .optional()
    .default([]),
})

export type CreateCandidateHttpInput = z.infer<typeof CreateCandidateSchema>
