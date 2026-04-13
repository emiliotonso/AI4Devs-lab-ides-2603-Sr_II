import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { EducationSection } from '../components/AddCandidateForm/EducationSection'
import { AddCandidateFormValues } from '../types/candidate.types'

function Wrapper() {
  const { control, handleSubmit, formState: { errors } } = useForm<AddCandidateFormValues>({
    defaultValues: { firstName: '', lastName: '', email: '', education: [], workExperience: [] },
  })
  return (
    <form onSubmit={handleSubmit(jest.fn())}>
      <EducationSection control={control} errors={errors} />
      <button type="submit">Enviar</button>
    </form>
  )
}

describe('EducationSection', () => {
  it('shows empty state message when no entries', () => {
    render(<Wrapper />)
    expect(screen.getByText('No hay formación añadida aún')).toBeInTheDocument()
  })

  it('adds a new entry when clicking "+ Añadir formación"', () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /añadir formación/i }))
    expect(screen.getByTestId('education-entry-0')).toBeInTheDocument()
    expect(screen.queryByText('No hay formación añadida aún')).toBeNull()
  })

  it('removes entry when clicking "Eliminar"', () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /añadir formación/i }))
    expect(screen.getByTestId('education-entry-0')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Eliminar formación 1/ }))
    expect(screen.queryByTestId('education-entry-0')).toBeNull()
    expect(screen.getByText('No hay formación añadida aún')).toBeInTheDocument()
  })

  it('shows error when endDate is before startDate', async () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /añadir formación/i }))

    fireEvent.change(screen.getByLabelText(/Institución/), { target: { value: 'MIT' } })
    fireEvent.change(screen.getByLabelText(/Título/), { target: { value: 'CS' } })
    fireEvent.change(screen.getByLabelText(/Fecha de inicio/), { target: { value: '2022-01-01' } })
    fireEvent.change(screen.getByLabelText(/Fecha de fin/), { target: { value: '2020-01-01' } })

    fireEvent.submit(screen.getByRole('button', { name: /Enviar/ }).closest('form')!)

    await waitFor(() => {
      expect(screen.getByText('La fecha de fin debe ser posterior a la de inicio')).toBeInTheDocument()
    })
  })
})
