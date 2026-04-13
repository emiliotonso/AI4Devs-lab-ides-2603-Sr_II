import {
  CreateCandidateFormData,
  CandidateResponse,
  ApiError,
  Either,
  left,
  right,
} from '../types/candidate.types'

const BASE_URL = process.env.REACT_APP_API_URL ?? 'http://localhost:3010'

export async function fetchStats(): Promise<{ totalCandidates: number }> {
  const response = await fetch(`${BASE_URL}/candidates/stats`)
  if (!response.ok) throw new Error('No se pudieron obtener las estadísticas')
  return response.json()
}

export async function createCandidate(
  data: CreateCandidateFormData,
  cvFile: File | null
): Promise<Either<ApiError, CandidateResponse>> {
  const formData = new FormData()

  formData.append('firstName', data.firstName)
  formData.append('lastName', data.lastName)
  formData.append('email', data.email)

  if (data.phone) formData.append('phone', data.phone)
  if (data.address) formData.append('address', data.address)

  formData.append('education', JSON.stringify(data.education))
  formData.append('workExperience', JSON.stringify(data.workExperience))

  if (cvFile !== null) {
    formData.append('cv', cvFile)
  }

  const response = await fetch(`${BASE_URL}/candidates`, {
    method: 'POST',
    body: formData,
  })

  if (response.status === 201) {
    const candidate: CandidateResponse = await response.json()
    return right(candidate)
  }

  const errorBody: ApiError = await response.json().catch(() => ({
    error: 'Error interno del servidor.',
  }))

  return left(errorBody)
}
