import { Either } from '@modules/shared/domain/either'
import { Candidate } from './candidate.entity'

export interface CandidateRepository {
  save(candidate: Candidate): Promise<Either<string, Candidate>>
  count(): Promise<number>
}
