import { Request, Response, NextFunction } from 'express'
import { z } from 'zod'

export const validateRequest =
  (schema: z.ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      next({ status: 400, details: result.error.flatten() })
      return
    }
    req.body = result.data
    next()
  }
