import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { WorkExperienceSection } from '../components/AddCandidateForm/WorkExperienceSection'
import { AddCandidateFormValues } from '../types/candidate.types'

function Wrapper({ onSubmit = jest.fn() }: { onSubmit?: (data: AddCandidateFormValues) => void }) {
  const { control, handleSubmit, formState: { errors } } = useForm<AddCandidateFormValues>({
    defaultValues: { firstName: '', lastName: '', email: '', education: [], workExperience: [] },
  })
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <WorkExperienceSection control={control} errors={errors} />
      <button type="submit">Enviar</button>
    </form>
  )
}

describe('WorkExperienceSection', () => {
  it('shows empty state message when no entries', () => {
    render(<Wrapper />)
    expect(screen.getByText('No hay experiencia laboral añadida aún')).toBeInTheDocument()
  })

  it('adds a new entry when clicking "Añadir experiencia"', () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /Añadir experiencia/ }))
    expect(screen.getByTestId('work-experience-entry-0')).toBeInTheDocument()
    expect(screen.queryByText('No hay experiencia laboral añadida aún')).toBeNull()
  })

  it('removes entry when clicking "Eliminar"', () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /Añadir experiencia/ }))
    fireEvent.click(screen.getByRole('button', { name: /Eliminar experiencia 1/ }))
    expect(screen.queryByTestId('work-experience-entry-0')).toBeNull()
    expect(screen.getByText('No hay experiencia laboral añadida aún')).toBeInTheDocument()
  })

  it('shows error when endDate is before startDate', async () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /Añadir experiencia/ }))
    fireEvent.change(screen.getByLabelText(/Empresa/), { target: { value: 'Acme' } })
    fireEvent.change(screen.getByLabelText(/Cargo/), { target: { value: 'Dev' } })
    fireEvent.change(screen.getByLabelText(/Fecha de inicio/), { target: { value: '2022-01-01' } })
    fireEvent.change(screen.getByLabelText(/Fecha de fin/), { target: { value: '2020-01-01' } })
    fireEvent.submit(screen.getByRole('button', { name: /Enviar/ }).closest('form')!)
    await waitFor(() => {
      expect(screen.getByText('La fecha de fin debe ser posterior a la de inicio')).toBeInTheDocument()
    })
  })

  it('endDate empty value is passed as undefined (not empty string)', async () => {
    const onSubmit = jest.fn()
    render(<Wrapper onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: /Añadir experiencia/ }))
    fireEvent.change(screen.getByLabelText(/Empresa/), { target: { value: 'Acme' } })
    fireEvent.change(screen.getByLabelText(/Cargo/), { target: { value: 'Dev' } })
    fireEvent.change(screen.getByLabelText(/Fecha de inicio/), { target: { value: '2022-01-01' } })
    // Leave endDate empty
    fireEvent.submit(screen.getByRole('button', { name: /Enviar/ }).closest('form')!)
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })
    const submitted: AddCandidateFormValues = onSubmit.mock.calls[0][0]
    expect(submitted.workExperience[0].endDate).toBeUndefined()
  })
})
