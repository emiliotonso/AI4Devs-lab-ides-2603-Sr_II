import { createCandidate } from '../services/candidate-api.service'
import { CreateCandidateFormData, isRight, isLeft } from '../types/candidate.types'

const baseData: CreateCandidateFormData = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  education: [],
  workExperience: [],
}

function mockFetch(status: number, body: unknown) {
  global.fetch = jest.fn().mockResolvedValue({
    status,
    json: () => Promise.resolve(body),
  }) as jest.Mock
}

afterEach(() => {
  jest.restoreAllMocks()
})

describe('createCandidate', () => {
  it('returns Right with candidate on 201', async () => {
    const candidate = { id: 1, firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', phone: null, address: null, cvFilePath: null, education: [], workExperience: [] }
    mockFetch(201, candidate)

    const result = await createCandidate(baseData, null)

    expect(isRight(result)).toBe(true)
    if (isRight(result)) expect(result.right.id).toBe(1)
  })

  it('returns Left with details on 400', async () => {
    const errorBody = { error: 'Datos inválidos', details: { email: ['Invalid'] } }
    mockFetch(400, errorBody)

    const result = await createCandidate(baseData, null)

    expect(isLeft(result)).toBe(true)
    if (isLeft(result)) {
      expect(result.left.error).toBe('Datos inválidos')
      expect(result.left.details).toBeDefined()
    }
  })

  it('returns Left on 409 duplicate email', async () => {
    mockFetch(409, { error: 'El email ya está registrado en el sistema.' })

    const result = await createCandidate(baseData, null)

    expect(isLeft(result)).toBe(true)
    if (isLeft(result)) expect(result.left.error).toContain('email')
  })

  it('returns Left on 500', async () => {
    mockFetch(500, { error: 'Error interno del servidor.' })

    const result = await createCandidate(baseData, null)

    expect(isLeft(result)).toBe(true)
    if (isLeft(result)) expect(result.left.error).toBeDefined()
  })

  it('includes cv in FormData when cvFile is provided', async () => {
    const candidate = { id: 1, firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', phone: null, address: null, cvFilePath: 'uploads/cv.pdf', education: [], workExperience: [] }
    mockFetch(201, candidate)

    const cvFile = new File(['content'], 'resume.pdf', { type: 'application/pdf' })
    await createCandidate(baseData, cvFile)

    const fetchCall = (global.fetch as jest.Mock).mock.calls[0]
    const formData: FormData = fetchCall[1].body
    expect(formData.get('cv')).toBe(cvFile)
  })

  it('does not include cv in FormData when cvFile is null', async () => {
    mockFetch(201, { id: 1, firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', phone: null, address: null, cvFilePath: null, education: [], workExperience: [] })

    await createCandidate(baseData, null)

    const fetchCall = (global.fetch as jest.Mock).mock.calls[0]
    const formData: FormData = fetchCall[1].body
    expect(formData.get('cv')).toBeNull()
  })

  it('serializes education array as JSON string in FormData', async () => {
    mockFetch(201, { id: 1, firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', phone: null, address: null, cvFilePath: null, education: [], workExperience: [] })

    const dataWithEdu: CreateCandidateFormData = {
      ...baseData,
      education: [{ institution: 'MIT', title: 'CS', startDate: '2020-01-01' }],
    }
    await createCandidate(dataWithEdu, null)

    const fetchCall = (global.fetch as jest.Mock).mock.calls[0]
    const formData: FormData = fetchCall[1].body
    const eduValue = formData.get('education') as string
    expect(typeof eduValue).toBe('string')
    expect(JSON.parse(eduValue)[0].institution).toBe('MIT')
  })
})
