import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { PersonalInfoSection } from './PersonalInfoSection'
import { EducationSection } from './EducationSection'
import { WorkExperienceSection } from './WorkExperienceSection'
import { CvUploadInput } from './CvUploadInput'
import { createCandidate } from '../../services/candidate-api.service'
import { AddCandidateFormValues, isLeft, isRight } from '../../types/candidate.types'

export function AddCandidateForm() {
  const navigate = useNavigate()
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
      return
    }

    const error = result.left

    // 400 with field-level details → setError on fields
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
      <div role="status" aria-live="polite">
        <p>{successMessage}</p>
        <button type="button" onClick={() => { reset(); setCvFile(null); setSuccessMessage(null) }}>
          Añadir otro candidato
        </button>
        <button type="button" onClick={() => navigate('/')}>
          Volver al Dashboard
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {errorBanner && (
        <div role="alert">
          <p>{errorBanner}</p>
          <button type="button" onClick={() => setErrorBanner(null)} aria-label="Cerrar error">
            ×
          </button>
        </div>
      )}

      <PersonalInfoSection control={control} errors={errors} />
      <EducationSection control={control} errors={errors} />
      <WorkExperienceSection control={control} errors={errors} />
      <CvUploadInput onChange={setCvFile} />

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Enviando…' : 'Añadir Candidato'}
      </button>
    </form>
  )
}
