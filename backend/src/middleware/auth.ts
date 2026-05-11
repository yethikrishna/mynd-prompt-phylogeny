import type { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../server.js';
import { UnauthorizedError, ForbiddenError } from './errorHandler.js';
import crypto from 'crypto';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  organizationId?: string;
  role: string;
}

declare module 'fastify' {
  interface FastifyRequest {
    user: AuthUser;
  }
}

export const authMiddleware = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    // Check for API key first
    const apiKey = request.headers['x-api-key'] as string;
    if (apiKey) {
      await validateApiKey(apiKey, request);
      return;
    }

    // Check for JWT token
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No authentication token provided');
    }

    const token = authHeader.substring(7);
    const decoded = request.jwt.verify<{ userId: string }>(token);
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        name: true,
        organizationId: true,
        role: true
      }
    });

    if (!user) {
      throw new UnauthorizedError('Invalid token - user not found');
    }

    request.user = user as AuthUser;
  } catch (error) {
    if (error instanceof UnauthorizedError || error instanceof ForbiddenError) {
      throw error;
    }
    throw new UnauthorizedError('Invalid or expired token');
  }
};

async function validateApiKey(apiKey: string, request: FastifyRequest) {
  // Extract prefix (first 8 chars)
  const prefix = apiKey.substring(0, 8);
  const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex');

  const apiKeyRecord = await prisma.apiKey.findFirst({
    where: {
      prefix,
      keyHash,
      OR: [
        { expiresAt: null },
        { expiresAt: { gt: new Date() } }
      ]
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          organizationId: true,
          role: true
        }
      }
    }
  });

  if (!apiKeyRecord) {
    throw new UnauthorizedError('Invalid API key');
  }

  // Update last used timestamp
  await prisma.apiKey.update({
    where: { id: apiKeyRecord.id },
    data: { lastUsedAt: new Date() }
  });

  request.user = apiKeyRecord.user as AuthUser;
}

export const requireRole = (roles: string[]) => {
  return async (request: FastifyRequest) => {
    if (!roles.includes(request.user.role)) {
      throw new ForbiddenError('Insufficient permissions');
    }
  };
};

export const requireOrganizationAccess = async (request: FastifyRequest, organizationId: string) => {
  if (request.user.organizationId !== organizationId) {
    throw new ForbiddenError('Access denied to this organization');
  }
};
