import { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { validateRequest } from '@contexts/candidate/infrastructure/http/validate-request.middleware'

const TestSchema = z.object({
  name: z.string().min(1),
  age: z.number().int().positive(),
})

function makeReq(body: unknown): Request {
  return { body } as unknown as Request
}

function makeRes(): Response {
  return {} as Response
}

describe('validateRequest middleware', () => {
  it('calls next() without error when body is valid', () => {
    const next = jest.fn() as jest.MockedFunction<NextFunction>
    const req = makeReq({ name: 'Alice', age: 30 })

    validateRequest(TestSchema)(req, makeRes(), next)

    expect(next).toHaveBeenCalledWith()
    expect(next).toHaveBeenCalledTimes(1)
  })

  it('sets req.body to the parsed value on success', () => {
    const next = jest.fn() as jest.MockedFunction<NextFunction>
    const req = makeReq({ name: '  Alice  ', age: 30 })

    validateRequest(TestSchema)(req, makeRes(), next)

    expect(req.body).toEqual({ name: '  Alice  ', age: 30 })
  })

  it('calls next({ status: 400, details }) when body is invalid', () => {
    const next = jest.fn() as jest.MockedFunction<NextFunction>
    const req = makeReq({ name: '', age: -1 })

    validateRequest(TestSchema)(req, makeRes(), next)

    expect(next).toHaveBeenCalledTimes(1)
    const arg = next.mock.calls[0][0] as unknown as { status: number; details: unknown }
    expect(arg.status).toBe(400)
    expect(arg.details).toBeDefined()
  })

  it('does not respond directly — only calls next', () => {
    const next = jest.fn() as jest.MockedFunction<NextFunction>
    const res = { json: jest.fn(), status: jest.fn() } as unknown as Response
    const req = makeReq({ name: '', age: 0 })

    validateRequest(TestSchema)(req, res, next)

    expect((res as any).json).not.toHaveBeenCalled()
    expect((res as any).status).not.toHaveBeenCalled()
    expect(next).toHaveBeenCalled()
  })

  it('works with any Zod schema (generic)', () => {
    const StringSchema = z.object({ value: z.string().url() })
    const next = jest.fn() as jest.MockedFunction<NextFunction>

    validateRequest(StringSchema)(makeReq({ value: 'not-a-url' }), makeRes(), next)

    const arg = next.mock.calls[0][0] as unknown as { status: number }
    expect(arg.status).toBe(400)
  })
})
