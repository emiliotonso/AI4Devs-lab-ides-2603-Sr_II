import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { CvUploadInput } from '../components/AddCandidateForm/CvUploadInput'

function makeFile(name: string, type: string, sizeBytes: number): File {
  const content = new Array(sizeBytes).fill('a').join('')
  return new File([content], name, { type })
}

// Helper: get the hidden file input by id
function getFileInput() {
  return document.querySelector<HTMLInputElement>('#cv-upload')!
}

describe('CvUploadInput', () => {
  it('renders without a file selected', () => {
    render(<CvUploadInput onChange={jest.fn()} />)
    expect(screen.getByText(/selecciona un archivo/i)).toBeInTheDocument()
    expect(screen.queryByTestId('cv-filename')).toBeNull()
  })

  it('shows filename and calls onChange(file) when valid PDF is selected', () => {
    const onChange = jest.fn()
    render(<CvUploadInput onChange={onChange} />)

    const file = makeFile('resume.pdf', 'application/pdf', 100)
    fireEvent.change(getFileInput(), { target: { files: [file] } })

    expect(screen.getByTestId('cv-filename')).toHaveTextContent('resume.pdf')
    expect(onChange).toHaveBeenCalledWith(file)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('shows error and calls onChange(null) for invalid file type', () => {
    const onChange = jest.fn()
    render(<CvUploadInput onChange={onChange} />)

    const file = makeFile('photo.jpg', 'image/jpeg', 100)
    fireEvent.change(getFileInput(), { target: { files: [file] } })

    expect(screen.getByRole('alert')).toHaveTextContent('Solo se permiten archivos PDF o DOCX')
    expect(onChange).toHaveBeenCalledWith(null)
    expect(screen.queryByTestId('cv-filename')).toBeNull()
  })

  it('shows error and calls onChange(null) for file exceeding 5 MB', () => {
    const onChange = jest.fn()
    render(<CvUploadInput onChange={onChange} />)

    const oversized = makeFile('big.pdf', 'application/pdf', 5 * 1024 * 1024 + 1)
    fireEvent.change(getFileInput(), { target: { files: [oversized] } })

    expect(screen.getByRole('alert')).toHaveTextContent('El archivo no debe superar 5 MB')
    expect(onChange).toHaveBeenCalledWith(null)
  })

  it('clears state and calls onChange(null) when clicking Limpiar', () => {
    const onChange = jest.fn()
    render(<CvUploadInput onChange={onChange} />)

    const file = makeFile('resume.pdf', 'application/pdf', 100)
    fireEvent.change(getFileInput(), { target: { files: [file] } })
    expect(screen.getByTestId('cv-filename')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Limpiar/ }))

    expect(screen.queryByTestId('cv-filename')).toBeNull()
    expect(onChange).toHaveBeenLastCalledWith(null)
  })
})
