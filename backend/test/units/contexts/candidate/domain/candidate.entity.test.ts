import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { isLeft, isRight } from '@modules/shared/domain/either'
import { isNothing, isJust, nothing, just } from '@modules/shared/domain/maybe'
import { Education } from '@contexts/candidate/domain/education.entity'
import { WorkExperience } from '@contexts/candidate/domain/work-experience.entity'
import { mkDate, mkEmail, mkCandidateId } from './helpers'

const validBase = () => ({
  firstName:      'Juan',
  lastName:       'García',
  email:          mkEmail('juan@example.com'),
  phone:          nothing(),
  address:        nothing(),
  cvFilePath:     nothing(),
  education:      [] as Education[],
  workExperience: [] as WorkExperience[],
})

describe('Candidate', () => {
  describe('Candidate.create() — casos válidos', () => {
    it('crea candidato con datos mínimos', () => {
      const result = Candidate.create(validBase())
      expect(isRight(result)).toBe(true)
    })

    it('el id es Nothing al crear (antes de persistir)', () => {
      const result = Candidate.create(validBase())
      if (isRight(result)) {
        expect(isNothing(result.right.id)).toBe(true)
      }
    })

    it('expone firstName y lastName correctamente', () => {
      const result = Candidate.create(validBase())
      if (isRight(result)) {
        expect(result.right.firstName).toBe('Juan')
        expect(result.right.lastName).toBe('García')
      }
    })

    it('expone el email correctamente', () => {
      const result = Candidate.create(validBase())
      if (isRight(result)) {
        expect(result.right.email.value).toBe('juan@example.com')
      }
    })

    it('crea candidato con phone y address opcionales', () => {
      const result = Candidate.create({
        ...validBase(),
        phone:   just('+34 600 000 000'),
        address: just('Calle Mayor 1, Madrid'),
      })
      expect(isRight(result)).toBe(true)
      if (isRight(result)) {
        expect(isJust(result.right.phone)).toBe(true)
        expect(isJust(result.right.address)).toBe(true)
      }
    })

    it('crea candidato con cvFilePath', () => {
      const result = Candidate.create({
        ...validBase(),
        cvFilePath: just('uploads/cv-123.pdf'),
      })
      if (isRight(result)) {
        expect(isJust(result.right.cvFilePath)).toBe(true)
      }
    })

    it('crea candidato con educación y experiencia', () => {
      const edu = Education.create({
        institution: 'UPM',
        title:       'Ingeniería',
        startDate:   mkDate('2015-09-01'),
        endDate:     just(mkDate('2020-06-30')),
      })
      const exp = WorkExperience.create({
        company:     'Acme',
        position:    'Dev',
        description: nothing(),
        startDate:   mkDate('2020-07-01'),
        endDate:     nothing(),
      })
      if (!isRight(edu) || !isRight(exp)) throw new Error('Setup fallido')

      const result = Candidate.create({
        ...validBase(),
        education:      [edu.right],
        workExperience: [exp.right],
      })
      expect(isRight(result)).toBe(true)
      if (isRight(result)) {
        expect(result.right.education).toHaveLength(1)
        expect(result.right.workExperience).toHaveLength(1)
      }
    })
  })

  describe('Candidate.create() — invariantes de negocio', () => {
    it('rechaza firstName vacío', () => {
      const result = Candidate.create({ ...validBase(), firstName: '' })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El nombre es requerido')
    })

    it('rechaza firstName solo con espacios', () => {
      const result = Candidate.create({ ...validBase(), firstName: '   ' })
      expect(isLeft(result)).toBe(true)
    })

    it('rechaza lastName vacío', () => {
      const result = Candidate.create({ ...validBase(), lastName: '' })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El apellido es requerido')
    })
  })

  describe('Candidate.reconstitute()', () => {
    it('reconstituye candidato con id asignado desde persistencia', () => {
      const id = mkCandidateId(1)
      const candidate = Candidate.reconstitute({
        ...validBase(),
        id: just(id),
      })
      expect(isJust(candidate.id)).toBe(true)
      if (isJust(candidate.id)) {
        expect(candidate.id.value.value).toBe(1)
      }
    })

    it('no requiere validación de invariantes (datos ya guardados)', () => {
      // reconstitute no retorna Either — siempre construye
      const candidate = Candidate.reconstitute({ ...validBase(), id: nothing() })
      expect(candidate).toBeDefined()
    })
  })
})
