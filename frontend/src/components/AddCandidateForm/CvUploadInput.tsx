import React, { useState, useRef } from 'react'

const ALLOWED_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const MAX_SIZE_BYTES = 5 * 1024 * 1024

interface CvUploadInputProps {
  onChange: (file: File | null) => void
  error?: string
}

export function CvUploadInput({ onChange, error }: CvUploadInputProps) {
  const [fileName, setFileName] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = 'cv-upload'
  const errorId = 'cv-upload-error'

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null

    if (!file) {
      setFileName(null)
      setValidationError(null)
      onChange(null)
      return
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileName(null)
      setValidationError('Solo se permiten archivos PDF o DOCX')
      onChange(null)
      return
    }

    if (file.size > MAX_SIZE_BYTES) {
      setFileName(null)
      setValidationError('El archivo no debe superar 5 MB')
      onChange(null)
      return
    }

    setFileName(file.name)
    setValidationError(null)
    onChange(file)
  }

  function handleClear() {
    setFileName(null)
    setValidationError(null)
    if (inputRef.current) inputRef.current.value = ''
    onChange(null)
  }

  const displayError = validationError ?? error
  return (
    <div>
      <label htmlFor={inputId}>
        Curriculum Vitae (PDF o DOCX, máx. 5 MB)
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept=".pdf,.docx"
        onChange={handleChange}
        aria-describedby={displayError ? errorId : undefined}
        aria-invalid={displayError ? 'true' : 'false'}
      />
      {fileName && (
        <span data-testid="cv-filename">{fileName}</span>
      )}
      {fileName && (
        <button type="button" onClick={handleClear}>
          Limpiar
        </button>
      )}
      {displayError && (
        <span id={errorId} role="alert">
          {displayError}
        </span>
      )}
    </div>
  )
}
