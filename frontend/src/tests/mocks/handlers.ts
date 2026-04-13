import { rest } from 'msw'

const API_URL = 'http://localhost:3010'

export const successResponse = {
  id: 1,
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  phone: null,
  address: null,
  cvFilePath: null,
  education: [],
  workExperience: [],
}

export const handlers = [
  rest.get(`${API_URL}/candidates/stats`, (_req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ totalCandidates: 0 }))
  }),
  rest.post(`${API_URL}/candidates`, (_req, res, ctx) => {
    return res(ctx.status(201), ctx.json(successResponse))
  }),
]

export const errorHandlers = {
  serverError: rest.post(`${API_URL}/candidates`, (_req, res, ctx) =>
    res(ctx.status(500), ctx.json({ error: 'Error interno del servidor.' }))
  ),
  validationError: rest.post(`${API_URL}/candidates`, (_req, res, ctx) =>
    res(
      ctx.status(400),
      ctx.json({
        error: 'Datos inválidos',
        details: {
          fieldErrors: { email: ['Introduce un correo electrónico válido'] },
          formErrors: [],
        },
      })
    )
  ),
  duplicateEmail: rest.post(`${API_URL}/candidates`, (_req, res, ctx) =>
    res(ctx.status(409), ctx.json({ error: 'El email ya está registrado en el sistema.' }))
  ),
  networkError: rest.post(`${API_URL}/candidates`, (_req, res) =>
    res.networkError('Failed to fetch')
  ),
}
