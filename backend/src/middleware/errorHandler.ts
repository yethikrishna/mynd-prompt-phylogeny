import type { FastifyError, FastifyRequest, FastifyReply } from 'fastify';

interface AppError extends FastifyError {
  statusCode?: number;
  code?: string;
  details?: Record<string, any>;
}

export const errorHandler = (
  error: AppError,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Log error in development
  if (process.env.NODE_ENV !== 'production') {
    console.error('Error:', error);
  }

  // Default error
  let statusCode = error.statusCode || 500;
  let message = 'An unexpected error occurred';
  let code = error.code || 'INTERNAL_ERROR';
  let details = error.details;

  // Handle specific error types
  if (error.name === 'PrismaClientKnownRequestError') {
    // @ts-ignore
    if (error.code === 'P2002') {
      statusCode = 409;
      message = 'Resource already exists';
      code = 'DUPLICATE_RECORD';
      // @ts-ignore
      details = { fields: error.meta?.target || [] };
    }
    // @ts-ignore
    if (error.code === 'P2025') {
      statusCode = 404;
      message = 'Resource not found';
      code = 'NOT_FOUND';
    }
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = error.message || 'Validation failed';
    code = 'VALIDATION_ERROR';
  }

  if (error.name === 'UnauthorizedError' || error.message.includes('Unauthorized')) {
    statusCode = 401;
    message = error.message || 'Unauthorized';
    code = 'UNAUTHORIZED';
  }

  if (error.message.includes('Forbidden') || error.message.includes('permission')) {
    statusCode = 403;
    message = error.message || 'Forbidden';
    code = 'FORBIDDEN';
  }

  // Send error response
  reply.status(statusCode).send({
    error: {
      code,
      message,
      ...(details && { details }),
      ...(process.env.NODE_ENV !== 'production' && { stack: error.stack })
    }
  });
};

export class HttpError extends Error {
  statusCode: number;
  code: string;
  details?: Record<string, any>;

  constructor(statusCode: number, message: string, code?: string, details?: Record<string, any>) {
    super(message);
    this.statusCode = statusCode;
    this.code = code || `HTTP_${statusCode}`;
    this.details = details;
    this.name = 'HttpError';
  }
}

export class NotFoundError extends HttpError {
  constructor(message = 'Resource not found') {
    super(404, message, 'NOT_FOUND');
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message = 'Unauthorized') {
    super(401, message, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends HttpError {
  constructor(message = 'Forbidden') {
    super(403, message, 'FORBIDDEN');
  }
}

export class BadRequestError extends HttpError {
  constructor(message = 'Bad request', details?: Record<string, any>) {
    super(400, message, 'BAD_REQUEST', details);
  }
}

export class ConflictError extends HttpError {
  constructor(message = 'Resource already exists') {
    super(409, message, 'CONFLICT');
  }
}
