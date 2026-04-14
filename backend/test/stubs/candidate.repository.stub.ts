import { Either, right, left } from '@modules/shared/domain/either'
import { just } from '@modules/shared/domain/maybe'
import { CandidateRepository } from '@contexts/candidate/domain/candidate.repository'
import { Candidate } from '@contexts/candidate/domain/candidate.entity'
import { CandidateId } from '@contexts/candidate/domain/candidate-id.value-object'

export class CandidateRepositoryStub implements CandidateRepository {
  private readonly _saved: Candidate[] = []
  private _nextError: string | undefined = undefined
  private _nextId = 1

  async save(candidate: Candidate): Promise<Either<string, Candidate>> {
    if (this._nextError !== undefined) {
      const error = this._nextError
      this._nextError = undefined
      return left(error)
    }

    const idResult = CandidateId.of(this._nextId++)
    if (idResult._tag === 'Left') return left(idResult.left)

    const persisted = Candidate.reconstitute({
      id:             just(idResult.right),
      firstName:      candidate.firstName,
      lastName:       candidate.lastName,
      email:          candidate.email,
      phone:          candidate.phone,
      address:        candidate.address,
      cvFilePath:     candidate.cvFilePath,
      education:      candidate.education,
      workExperience: candidate.workExperience,
    })

    this._saved.push(persisted)
    return right(persisted)
  }

  async count(): Promise<number> {
    return this._saved.length
  }

  getSaved(): Candidate[] {
    return [...this._saved]
  }

  simulateError(error: string): void {
    this._nextError = error
  }

  reset(): void {
    this._saved.length = 0
    this._nextError = undefined
    this._nextId = 1
  }
}
