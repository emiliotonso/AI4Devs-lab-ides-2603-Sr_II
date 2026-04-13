import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { PersonalInfoSection } from '../components/AddCandidateForm/PersonalInfoSection'
import { AddCandidateFormValues } from '../types/candidate.types'

function Wrapper({ onSubmit = jest.fn() }: { onSubmit?: (data: AddCandidateFormValues) => void }) {
  const { control, handleSubmit, formState: { errors } } = useForm<AddCandidateFormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      education: [],
      workExperience: [],
    },
  })
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PersonalInfoSection control={control} errors={errors} />
      <button type="submit">Enviar</button>
    </form>
  )
}

describe('PersonalInfoSection', () => {
  it('renders all personal info fields', () => {
    render(<Wrapper />)
    expect(screen.getByLabelText(/Nombre/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Apellido/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Correo electrónico/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Teléfono/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Dirección/)).toBeInTheDocument()
  })

  it('shows "Este campo es obligatorio" for firstName when submitted empty', async () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /Enviar/ }))
    await waitFor(() => {
      expect(screen.getAllByText('Este campo es obligatorio').length).toBeGreaterThan(0)
    })
  })

  it('shows email validation error for invalid email', async () => {
    render(<Wrapper />)
    // Fill all required fields so only the email pattern error fires
    fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: 'Jane' } })
    fireEvent.blur(screen.getByLabelText(/Nombre/))
    fireEvent.change(screen.getByLabelText(/Apellido/), { target: { value: 'Doe' } })
    fireEvent.blur(screen.getByLabelText(/Apellido/))
    fireEvent.change(screen.getByLabelText(/Correo electrónico/), { target: { value: 'not-an-email' } })
    fireEvent.blur(screen.getByLabelText(/Correo electrónico/))
    fireEvent.submit(screen.getByRole('button', { name: /Enviar/ }).closest('form')!)
    await waitFor(() => {
      expect(screen.getByText('Introduce un correo electrónico válido')).toBeInTheDocument()
    })
  })

  it('does not show errors when all required fields are valid', async () => {
    const onSubmit = jest.fn()
    render(<Wrapper onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: 'Jane' } })
    fireEvent.change(screen.getByLabelText(/Apellido/), { target: { value: 'Doe' } })
    fireEvent.change(screen.getByLabelText(/Correo electrónico/), { target: { value: 'jane@example.com' } })
    fireEvent.submit(screen.getByRole('button', { name: /Enviar/ }).closest('form')!)
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
