import { CreateCandidateSchema } from '@contexts/candidate/infrastructure/http/candidate.schema'

const validBase = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
}

describe('CreateCandidateSchema', () => {
  describe('firstName / lastName', () => {
    it('rejects empty firstName', () => {
      const r = CreateCandidateSchema.safeParse({ ...validBase, firstName: '' })
      expect(r.success).toBe(false)
    })

    it('rejects empty lastName', () => {
      const r = CreateCandidateSchema.safeParse({ ...validBase, lastName: '' })
      expect(r.success).toBe(false)
    })
  })

  describe('email', () => {
    it('rejects invalid email format', () => {
      const r = CreateCandidateSchema.safeParse({ ...validBase, email: 'not-an-email' })
      expect(r.success).toBe(false)
    })

    it('accepts valid email', () => {
      const r = CreateCandidateSchema.safeParse(validBase)
      expect(r.success).toBe(true)
    })
  })

  describe('optional fields default values', () => {
    it('education defaults to empty array when absent', () => {
      const r = CreateCandidateSchema.safeParse(validBase)
      expect(r.success).toBe(true)
      if (r.success) expect(r.data.education).toEqual([])
    })

    it('workExperience defaults to empty array when absent', () => {
      const r = CreateCandidateSchema.safeParse(validBase)
      expect(r.success).toBe(true)
      if (r.success) expect(r.data.workExperience).toEqual([])
    })
  })

  describe('education parsing', () => {
    const edu = { institution: 'MIT', title: 'CS', startDate: '2020-01-01' }

    it('parses education when provided as a JSON string (multipart/form-data)', () => {
      const r = CreateCandidateSchema.safeParse({
        ...validBase,
        education: JSON.stringify([edu]),
      })
      expect(r.success).toBe(true)
      if (r.success) {
        expect(r.data.education).toHaveLength(1)
        expect(r.data.education[0].institution).toBe('MIT')
      }
    })

    it('parses education when provided as a direct array (JSON body)', () => {
      const r = CreateCandidateSchema.safeParse({ ...validBase, education: [edu] })
      expect(r.success).toBe(true)
      if (r.success) expect(r.data.education[0].title).toBe('CS')
    })
  })

  describe('workExperience validation', () => {
    it('rejects workExperience entry missing company', () => {
      const r = CreateCandidateSchema.safeParse({
        ...validBase,
        workExperience: [{ position: 'Dev', startDate: '2021-01-01' }],
      })
      expect(r.success).toBe(false)
      if (!r.success) {
        // company error surfaces in workExperience field via format()
        const formatted = r.error.format()
        expect(JSON.stringify(formatted)).toContain('company')
      }
    })

    it('accepts valid workExperience entry', () => {
      const r = CreateCandidateSchema.safeParse({
        ...validBase,
        workExperience: [{ company: 'Acme', position: 'Dev', startDate: '2021-01-01' }],
      })
      expect(r.success).toBe(true)
    })
  })
})
