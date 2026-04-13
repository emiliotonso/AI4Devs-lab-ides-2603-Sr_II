import { CreateCandidateUseCase } from '@contexts/candidate/application/create-candidate/create-candidate.use-case'
import { CreateCandidateCommand } from '@contexts/candidate/application/create-candidate/create-candidate.command'
import { CandidateRepositoryStub } from '../../../../stubs/candidate.repository.stub'
import { isLeft, isRight } from '@modules/shared/domain/either'
import { isJust, isNothing } from '@modules/shared/domain/maybe'

const validCommand = (): CreateCandidateCommand => ({
  firstName:      'Juan',
  lastName:       'García',
  email:          'juan@example.com',
  phone:          undefined,
  address:        undefined,
  cvFilePath:     undefined,
  education:      [],
  workExperience: [],
})

describe('CreateCandidateUseCase', () => {
  let repository: CandidateRepositoryStub
  let useCase: CreateCandidateUseCase

  beforeEach(() => {
    repository = new CandidateRepositoryStub()
    useCase    = new CreateCandidateUseCase(repository)
  })

  describe('happy path', () => {
    it('retorna Right con el candidato creado', async () => {
      const result = await useCase.execute(validCommand())
      expect(isRight(result)).toBe(true)
    })

    it('el candidato retornado tiene id asignado (Just)', async () => {
      const result = await useCase.execute(validCommand())
      if (isRight(result)) {
        expect(isJust(result.right.id)).toBe(true)
      }
    })

    it('llama save exactamente una vez', async () => {
      await useCase.execute(validCommand())
      expect(repository.getSaved()).toHaveLength(1)
    })

    it('el candidato guardado tiene los datos del comando', async () => {
      await useCase.execute(validCommand())
      const saved = repository.getSaved()[0]
      expect(saved.firstName).toBe('Juan')
      expect(saved.lastName).toBe('García')
      expect(saved.email.value).toBe('juan@example.com')
    })

    it('campos opcionales ausentes se guardan como Nothing', async () => {
      const result = await useCase.execute(validCommand())
      if (isRight(result)) {
        expect(isNothing(result.right.phone)).toBe(true)
        expect(isNothing(result.right.address)).toBe(true)
        expect(isNothing(result.right.cvFilePath)).toBe(true)
      }
    })

    it('campos opcionales presentes se guardan como Just', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        phone:      '+34 600 000 000',
        address:    'Calle Mayor 1',
        cvFilePath: 'uploads/cv.pdf',
      })
      if (isRight(result)) {
        expect(isJust(result.right.phone)).toBe(true)
        expect(isJust(result.right.address)).toBe(true)
        expect(isJust(result.right.cvFilePath)).toBe(true)
      }
    })

    it('persiste educación correctamente', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        education: [{ institution: 'UPM', title: 'Ingeniería', startDate: '2015-09-01', endDate: '2019-06-30' }],
      })
      if (isRight(result)) {
        expect(result.right.education).toHaveLength(1)
        expect(result.right.education[0].institution).toBe('UPM')
      }
    })

    it('persiste educación sin endDate (en curso)', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        education: [{ institution: 'UPM', title: 'Máster', startDate: '2022-09-01' }],
      })
      if (isRight(result)) {
        expect(result.right.education[0].endDate._tag).toBe('Nothing')
      }
    })

    it('persiste experiencia laboral correctamente', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        workExperience: [{ company: 'Acme', position: 'Dev', startDate: '2020-01-01' }],
      })
      if (isRight(result)) {
        expect(result.right.workExperience).toHaveLength(1)
        expect(result.right.workExperience[0].company).toBe('Acme')
      }
    })
  })

  describe('validaciones de email', () => {
    it('retorna Left si el email es inválido', async () => {
      const result = await useCase.execute({ ...validCommand(), email: 'no-es-email' })
      expect(isLeft(result)).toBe(true)
    })

    it('no llama save si el email es inválido', async () => {
      await useCase.execute({ ...validCommand(), email: 'bad' })
      expect(repository.getSaved()).toHaveLength(0)
    })
  })

  describe('validaciones de candidato', () => {
    it('retorna Left si firstName está vacío', async () => {
      const result = await useCase.execute({ ...validCommand(), firstName: '' })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El nombre es requerido')
    })

    it('retorna Left si lastName está vacío', async () => {
      const result = await useCase.execute({ ...validCommand(), lastName: '' })
      expect(isLeft(result)).toBe(true)
    })

    it('no llama save si hay error de dominio', async () => {
      await useCase.execute({ ...validCommand(), firstName: '' })
      expect(repository.getSaved()).toHaveLength(0)
    })
  })

  describe('validaciones de educación', () => {
    it('retorna Left si startDate de educación es inválida', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        education: [{ institution: 'UPM', title: 'Título', startDate: 'fecha-invalida' }],
      })
      expect(isLeft(result)).toBe(true)
    })

    it('retorna Left si endDate es anterior a startDate en educación', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        education: [{ institution: 'UPM', title: 'Título', startDate: '2022-01-01', endDate: '2020-01-01' }],
      })
      expect(isLeft(result)).toBe(true)
    })
  })

  describe('validaciones de experiencia laboral', () => {
    it('retorna Left si startDate de experiencia es inválida', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        workExperience: [{ company: 'Acme', position: 'Dev', startDate: 'invalid' }],
      })
      expect(isLeft(result)).toBe(true)
    })

    it('retorna Left si endDate es anterior a startDate en experiencia', async () => {
      const result = await useCase.execute({
        ...validCommand(),
        workExperience: [{ company: 'Acme', position: 'Dev', startDate: '2022-01-01', endDate: '2020-01-01' }],
      })
      expect(isLeft(result)).toBe(true)
    })
  })

  describe('errores del repositorio', () => {
    it('retorna Left si el repositorio falla', async () => {
      repository.simulateError('El email ya está registrado')
      const result = await useCase.execute(validCommand())
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El email ya está registrado')
    })

    it('propaga el error del repositorio sin transformarlo', async () => {
      repository.simulateError('Error de conexión')
      const result = await useCase.execute(validCommand())
      if (isLeft(result)) expect(result.left).toBe('Error de conexión')
    })
  })
})
