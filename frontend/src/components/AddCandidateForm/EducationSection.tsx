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
        <p className="section-empty">No hay formación añadida aún</p>
      )}

      {fields.map((field, index) => {
        const eduErrors = errors.education?.[index]
        return (
          <div key={field.id} className="section-entry" data-testid={`education-entry-${index}`}>
            <div className="section-entry-header">
              <span className="section-entry-title">Formación {index + 1}</span>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => remove(index)}
                aria-label={`Eliminar formación ${index + 1}`}
              >
                Eliminar
              </button>
            </div>

            <div className="section-entry-grid">
              <div className="field field-full">
                <label htmlFor={`education.${index}.institution`}>Institución *</label>
                <Controller
                  name={`education.${index}.institution`}
                  control={control}
                  rules={{ required: 'Este campo es obligatorio' }}
                  render={({ field: f }) => (
                    <input
                      {...f}
                      id={`education.${index}.institution`}
                      placeholder="Universidad, centro de formación…"
                      aria-invalid={eduErrors?.institution ? 'true' : 'false'}
                      aria-describedby={eduErrors?.institution ? `edu-${index}-institution-error` : undefined}
                    />
                  )}
                />
                {eduErrors?.institution && (
                  <span id={`edu-${index}-institution-error`} className="field-error" role="alert">
                    {eduErrors.institution.message}
                  </span>
                )}
              </div>

              <div className="field field-full">
                <label htmlFor={`education.${index}.title`}>Título *</label>
                <Controller
                  name={`education.${index}.title`}
                  control={control}
                  rules={{ required: 'Este campo es obligatorio' }}
                  render={({ field: f }) => (
                    <input
                      {...f}
                      id={`education.${index}.title`}
                      placeholder="Grado, Máster, FP…"
                      aria-invalid={eduErrors?.title ? 'true' : 'false'}
                      aria-describedby={eduErrors?.title ? `edu-${index}-title-error` : undefined}
                    />
                  )}
                />
                {eduErrors?.title && (
                  <span id={`edu-${index}-title-error`} className="field-error" role="alert">
                    {eduErrors.title.message}
                  </span>
                )}
              </div>

              <div className="field">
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
                      aria-describedby={eduErrors?.startDate ? `edu-${index}-startDate-error` : undefined}
                    />
                  )}
                />
                {eduErrors?.startDate && (
                  <span id={`edu-${index}-startDate-error`} className="field-error" role="alert">
                    {eduErrors.startDate.message}
                  </span>
                )}
              </div>

              <div className="field">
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
                      aria-describedby={eduErrors?.endDate ? `edu-${index}-endDate-error` : undefined}
                    />
                  )}
                />
                {eduErrors?.endDate && (
                  <span id={`edu-${index}-endDate-error`} className="field-error" role="alert">
                    {eduErrors.endDate.message}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}

      <button
        type="button"
        className="btn btn-secondary section-add-btn"
        onClick={() => append({ institution: '', title: '', startDate: '', endDate: '' })}
      >
        + Añadir formación
      </button>
    </fieldset>
  )
}
