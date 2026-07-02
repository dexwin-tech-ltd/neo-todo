import { ZodSchema } from 'zod';

export function validateResponse<T>(data: unknown, schema: ZodSchema<T>): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    const error = new Error('Response validation failed') as Error & {
      type: string;
      issues: unknown;
    };
    error.type = 'response_validation_failed';
    error.issues = result.error.format();
    throw error;
  }

  return result.data;
}