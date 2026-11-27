import type { RequestHandler } from "express";
import { z } from "zod";

/**
 * @description Creates an Express middleware that validates the request body against a Zod schema. If validation succeeds, the parsed and validated data replaces `req.body`, and the middleware passes control to the next handler. If validation fails, responds with HTTP 400 and returns a structured
 * validation error response.
 *
 * @template S - The Zod schema type used to validate the request body.
 * @param {S} schema - The Zod schema to validate the request body against.
 * @returns {RequestHandler} An Express middleware that validates and transforms `req.body`.
 *
 * @example
 * const createUserSchema = z.object({
 *   name: z.string().min(1),
 *   email: z.string().email(),
 * });
 *
 * router.post("/users", zodExpressValidator(createUserSchema), createUser);
 */

export function zodExpressValidator<S extends z.ZodType>(
  schema: S,
): RequestHandler<Record<string, string>, unknown, z.output<S>> {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: z.flattenError(result.error),
      });
      return;
    }

    req.body = result.data;
    next();
  };
}
