import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { PersonalInfoSection } from './PersonalInfoSection'
import { EducationSection } from './EducationSection'
import { WorkExperienceSection } from './WorkExperienceSection'
import { CvUploadInput } from './CvUploadInput'
import { createCandidate } from '../../services/candidate-api.service'
import { AddCandidateFormValues, isLeft, isRight } from '../../types/candidate.types'
import './AddCandidateForm.css'

export function AddCandidateForm() {
  const navigate = useNavigate()
  const successRef = useRef<HTMLDivElement>(null)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorBanner, setErrorBanner] = useState<string | null>(null)

  const { control, handleSubmit, formState: { errors }, reset, setError } = useForm<AddCandidateFormValues>({
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '', address: '',
      education: [], workExperience: [],
    },
  })

  const onSubmit = async (data: AddCandidateFormValues) => {
    setIsLoading(true)
    setErrorBanner(null)

    const result = await createCandidate(
      {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        education: data.education,
        workExperience: data.workExperience,
      },
      cvFile
    )

    setIsLoading(false)

    if (isRight(result)) {
      setSuccessMessage('El candidato ha sido añadido exitosamente al sistema.')
      setTimeout(() => successRef.current?.focus(), 50)
      return
    }

    const error = result.left

    if (error.details && typeof error.details === 'object') {
      const details = error.details as Record<string, string[]>
      for (const [field, messages] of Object.entries(details)) {
        if (Array.isArray(messages) && messages.length > 0) {
          setError(field as keyof AddCandidateFormValues, { message: messages[0] })
        }
      }
    }

    setErrorBanner(error.error)
  }

  if (successMessage) {
    return (
      <div className="success-panel" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
        <div className="success-icon" aria-hidden="true">✓</div>
        <h2 className="success-title">¡Candidato añadido!</h2>
        <p className="success-message">{successMessage}</p>
        <div className="success-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => { reset(); setCvFile(null); setSuccessMessage(null) }}
          >
            Añadir otro candidato
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/')}
          >
            Volver al Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="add-candidate-form">
      <h1 className="form-page-heading">Añadir Candidato</h1>

      {errorBanner && (
        <div role="alert" className="alert alert-error">
          <p className="alert-message">{errorBanner}</p>
          <button
            type="button"
            className="alert-close"
            onClick={() => setErrorBanner(null)}
            aria-label="Cerrar mensaje de error"
          >
            ×
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Formulario de candidato">
        <PersonalInfoSection control={control} errors={errors} />
        <EducationSection control={control} errors={errors} />
        <WorkExperienceSection control={control} errors={errors} />
        <CvUploadInput onChange={setCvFile} />

        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
            {isLoading ? (
              <><span className="spinner" aria-hidden="true" /> Enviando…</>
            ) : (
              'Añadir Candidato'
            )}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/')}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
