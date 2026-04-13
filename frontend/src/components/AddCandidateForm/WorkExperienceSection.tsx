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
        <p className="section-empty">No hay experiencia laboral añadida aún</p>
      )}

      {fields.map((field, index) => {
        const wxErrors = errors.workExperience?.[index]
        return (
          <div key={field.id} className="section-entry" data-testid={`work-experience-entry-${index}`}>
            <div className="section-entry-header">
              <span className="section-entry-title">Experiencia {index + 1}</span>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => remove(index)}
                aria-label={`Eliminar experiencia ${index + 1}`}
              >
                Eliminar
              </button>
            </div>

            <div className="section-entry-grid">
              <div className="field">
                <label htmlFor={`workExperience.${index}.company`}>Empresa *</label>
                <Controller
                  name={`workExperience.${index}.company`}
                  control={control}
                  rules={{ required: 'Este campo es obligatorio' }}
                  render={({ field: f }) => (
                    <input
                      {...f}
                      id={`workExperience.${index}.company`}
                      placeholder="Nombre de la empresa"
                      aria-invalid={wxErrors?.company ? 'true' : 'false'}
                      aria-describedby={wxErrors?.company ? `wx-${index}-company-error` : undefined}
                    />
                  )}
                />
                {wxErrors?.company && (
                  <span id={`wx-${index}-company-error`} className="field-error" role="alert">
                    {wxErrors.company.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor={`workExperience.${index}.position`}>Cargo *</label>
                <Controller
                  name={`workExperience.${index}.position`}
                  control={control}
                  rules={{ required: 'Este campo es obligatorio' }}
                  render={({ field: f }) => (
                    <input
                      {...f}
                      id={`workExperience.${index}.position`}
                      placeholder="Título del puesto"
                      aria-invalid={wxErrors?.position ? 'true' : 'false'}
                      aria-describedby={wxErrors?.position ? `wx-${index}-position-error` : undefined}
                    />
                  )}
                />
                {wxErrors?.position && (
                  <span id={`wx-${index}-position-error`} className="field-error" role="alert">
                    {wxErrors.position.message}
                  </span>
                )}
              </div>

              <div className="field">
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
                      aria-describedby={wxErrors?.startDate ? `wx-${index}-startDate-error` : undefined}
                    />
                  )}
                />
                {wxErrors?.startDate && (
                  <span id={`wx-${index}-startDate-error`} className="field-error" role="alert">
                    {wxErrors.startDate.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor={`workExperience.${index}.endDate`}>
                  Fecha de fin <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>(vacío = empleo actual)</span>
                </label>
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
                      aria-describedby={wxErrors?.endDate ? `wx-${index}-endDate-error` : undefined}
                    />
                  )}
                />
                {wxErrors?.endDate && (
                  <span id={`wx-${index}-endDate-error`} className="field-error" role="alert">
                    {wxErrors.endDate.message}
                  </span>
                )}
              </div>

              <div className="field field-full">
                <label htmlFor={`workExperience.${index}.description`}>Descripción</label>
                <Controller
                  name={`workExperience.${index}.description`}
                  control={control}
                  render={({ field: f }) => (
                    <textarea
                      {...f}
                      value={f.value ?? ''}
                      id={`workExperience.${index}.description`}
                      placeholder="Responsabilidades, logros…"
                      rows={3}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        )
      })}

      <button
        type="button"
        className="btn btn-secondary section-add-btn"
        onClick={() => append({ company: '', position: '', description: undefined, startDate: '', endDate: undefined })}
      >
        + Añadir experiencia
      </button>
    </fieldset>
  )
}
