import React from 'react'
import { Control, Controller, FieldErrors, useFieldArray } from 'react-hook-form'
import { AddCandidateFormValues } from '../../types/candidate.types'

type Props = {
  control: Control<AddCandidateFormValues>
  errors: FieldErrors<AddCandidateFormValues>
}

export function WorkExperienceSection({ control, errors }: Props) {
  const { fields, append, remove } = useFieldArray({ control, name: 'workExperience' })

  return (
    <fieldset>
      <legend>Experiencia laboral</legend>

      {fields.length === 0 && (
        <p>No hay experiencia laboral añadida aún</p>
      )}

      {fields.map((field, index) => {
        const wxErrors = errors.workExperience?.[index]
        return (
          <div key={field.id} data-testid={`work-experience-entry-${index}`}>
            <div>
              <label htmlFor={`workExperience.${index}.company`}>Empresa *</label>
              <Controller
                name={`workExperience.${index}.company`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`workExperience.${index}.company`}
                    aria-invalid={wxErrors?.company ? 'true' : 'false'}
                  />
                )}
              />
              {wxErrors?.company && (
                <span role="alert">{wxErrors.company.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`workExperience.${index}.position`}>Cargo *</label>
              <Controller
                name={`workExperience.${index}.position`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`workExperience.${index}.position`}
                    aria-invalid={wxErrors?.position ? 'true' : 'false'}
                  />
                )}
              />
              {wxErrors?.position && (
                <span role="alert">{wxErrors.position.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`workExperience.${index}.description`}>Descripción</label>
              <Controller
                name={`workExperience.${index}.description`}
                control={control}
                render={({ field: f }) => (
                  <textarea
                    {...f}
                    id={`workExperience.${index}.description`}
                  />
                )}
              />
            </div>

            <div>
              <label htmlFor={`workExperience.${index}.startDate`}>Fecha de inicio *</label>
              <Controller
                name={`workExperience.${index}.startDate`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`workExperience.${index}.startDate`}
                    type="date"
                    aria-invalid={wxErrors?.startDate ? 'true' : 'false'}
                  />
                )}
              />
              {wxErrors?.startDate && (
                <span role="alert">{wxErrors.startDate.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`workExperience.${index}.endDate`}>Fecha de fin (vacío = empleo actual)</label>
              <Controller
                name={`workExperience.${index}.endDate`}
                control={control}
                rules={{
                  validate: (endDate, formValues) => {
                    if (!endDate) return true
                    const startDate = formValues.workExperience[index]?.startDate
                    if (!startDate) return true
                    return endDate > startDate || 'La fecha de fin debe ser posterior a la de inicio'
                  },
                }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    value={f.value ?? ''}
                    onChange={(e) => f.onChange(e.target.value || undefined)}
                    id={`workExperience.${index}.endDate`}
                    type="date"
                    aria-invalid={wxErrors?.endDate ? 'true' : 'false'}
                  />
                )}
              />
              {wxErrors?.endDate && (
                <span role="alert">{wxErrors.endDate.message}</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Eliminar experiencia ${index + 1}`}
            >
              Eliminar
            </button>
          </div>
        )
      })}

      <button
        type="button"
        onClick={() =>
          append({ company: '', position: '', description: undefined, startDate: '', endDate: undefined })
        }
      >
        Añadir experiencia
      </button>
    </fieldset>
  )
}
