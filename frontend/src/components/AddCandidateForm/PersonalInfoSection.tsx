import React from 'react'
import { Control, Controller, FieldErrors } from 'react-hook-form'
import { AddCandidateFormValues } from '../../types/candidate.types'
import './PersonalInfoSection.css'

type Props = {
  control: Control<AddCandidateFormValues>
  errors: FieldErrors<AddCandidateFormValues>
}

type FieldConfig = {
  name: keyof Pick<AddCandidateFormValues, 'firstName' | 'lastName' | 'email' | 'phone' | 'address'>
  label: string
  required?: boolean
  type?: string
}

const FIELDS: FieldConfig[] = [
  { name: 'firstName', label: 'Nombre', required: true },
  { name: 'lastName', label: 'Apellido', required: true },
  { name: 'email', label: 'Correo electrónico', required: true, type: 'email' },
  { name: 'phone', label: 'Teléfono' },
  { name: 'address', label: 'Dirección' },
]

export function PersonalInfoSection({ control, errors }: Props) {
  return (
    <fieldset>
      <legend>Datos personales</legend>
      <div className="personal-info-grid">
        {FIELDS.map(({ name, label, required, type = 'text' }) => {
          const error = errors[name]
          const errorId = `${name}-error`
          return (
            <div key={name} className="field">
              <label htmlFor={name}>{label}{required && ' *'}</label>
              <Controller
                name={name}
                control={control}
                rules={{
                  required: required ? 'Este campo es obligatorio' : false,
                  ...(name === 'email'
                    ? {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Introduce un correo electrónico válido',
                        },
                      }
                    : {}),
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    id={name}
                    type={type}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? errorId : undefined}
                  />
                )}
              />
              {error && (
                <span id={errorId} className="field-error" role="alert">
                  {error.message}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
