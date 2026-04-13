import React from 'react'
import { Control, Controller, FieldErrors, useFieldArray } from 'react-hook-form'
import { AddCandidateFormValues } from '../../types/candidate.types'

type Props = {
  control: Control<AddCandidateFormValues>
  errors: FieldErrors<AddCandidateFormValues>
}

export function EducationSection({ control, errors }: Props) {
  const { fields, append, remove } = useFieldArray({ control, name: 'education' })

  return (
    <fieldset>
      <legend>Formación académica</legend>

      {fields.length === 0 && (
        <p>No hay formación añadida aún</p>
      )}

      {fields.map((field, index) => {
        const eduErrors = errors.education?.[index]
        return (
          <div key={field.id} data-testid={`education-entry-${index}`}>
            <div>
              <label htmlFor={`education.${index}.institution`}>Institución *</label>
              <Controller
                name={`education.${index}.institution`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`education.${index}.institution`}
                    aria-invalid={eduErrors?.institution ? 'true' : 'false'}
                  />
                )}
              />
              {eduErrors?.institution && (
                <span role="alert">{eduErrors.institution.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`education.${index}.title`}>Título *</label>
              <Controller
                name={`education.${index}.title`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`education.${index}.title`}
                    aria-invalid={eduErrors?.title ? 'true' : 'false'}
                  />
                )}
              />
              {eduErrors?.title && (
                <span role="alert">{eduErrors.title.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`education.${index}.startDate`}>Fecha de inicio *</label>
              <Controller
                name={`education.${index}.startDate`}
                control={control}
                rules={{ required: 'Este campo es obligatorio' }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`education.${index}.startDate`}
                    type="date"
                    aria-invalid={eduErrors?.startDate ? 'true' : 'false'}
                  />
                )}
              />
              {eduErrors?.startDate && (
                <span role="alert">{eduErrors.startDate.message}</span>
              )}
            </div>

            <div>
              <label htmlFor={`education.${index}.endDate`}>Fecha de fin</label>
              <Controller
                name={`education.${index}.endDate`}
                control={control}
                rules={{
                  validate: (endDate, formValues) => {
                    if (!endDate) return true
                    const startDate = formValues.education[index]?.startDate
                    if (!startDate) return true
                    return endDate > startDate || 'La fecha de fin debe ser posterior a la de inicio'
                  },
                }}
                render={({ field: f }) => (
                  <input
                    {...f}
                    id={`education.${index}.endDate`}
                    type="date"
                    aria-invalid={eduErrors?.endDate ? 'true' : 'false'}
                  />
                )}
              />
              {eduErrors?.endDate && (
                <span role="alert">{eduErrors.endDate.message}</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Eliminar formación ${index + 1}`}
            >
              Eliminar
            </button>
          </div>
        )
      })}

      <button
        type="button"
        onClick={() =>
          append({ institution: '', title: '', startDate: '', endDate: '' })
        }
      >
        Añadir educación
      </button>
    </fieldset>
  )
}
