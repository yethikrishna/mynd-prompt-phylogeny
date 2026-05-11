import fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import jwt from '@fastify/jwt';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { PrismaClient } from '@prisma/client';

import config from './config/index.js';
import { registerRoutes } from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { authMiddleware } from './middleware/auth.js';

// Initialize Prisma client
export const prisma = new PrismaClient({
  log: config.isDevelopment ? ['query', 'error', 'warn'] : ['error']
});

// Create Fastify instance
const server = fastify({
  logger: config.isDevelopment,
  disableRequestLogging: !config.isDevelopment
});

// Register core plugins
await server.register(cors, {
  origin: config.corsOrigins,
  credentials: true
});

await server.register(helmet, {
  contentSecurityPolicy: config.isProduction ? undefined : false
});

await server.register(jwt, {
  secret: config.jwtSecret
});

await server.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute',
  keyGenerator: (req) => {
    return (req.user as any)?.id || req.ip;
  }
});

// Register Swagger/OpenAPI
if (!config.isProduction) {
  await server.register(swagger, {
    openapi: {
      info: {
        title: 'MYND Prompt Phylogeny API',
        description: 'The world\'s first prompt and agent evolutionary lineage tracking system',
        version: '1.0.0'
      },
      servers: [{ url: `http://localhost:${config.port}` }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          },
          apiKeyAuth: {
            type: 'apiKey',
            name: 'X-API-Key',
            in: 'header'
          }
        }
      }
    }
  });

  await server.register(swaggerUi, {
    routePrefix: '/documentation',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true
    }
  });
}

// Register middleware
server.setErrorHandler(errorHandler);
server.decorate('authenticate', authMiddleware);

// Health check endpoint
server.get('/health', async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { 
      status: 'healthy', 
      timestamp: new Date().toISOString(),
      services: {
        database: 'connected',
        server: 'running'
      }
    };
  } catch (error) {
    return { 
      status: 'unhealthy', 
      timestamp: new Date().toISOString(),
      error: (error as Error).message
    };
  }
});

// Register all routes
await registerRoutes(server);

// Start server
const start = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    await server.listen({ port: config.port, host: '0.0.0.0' });
    console.log(`🚀 MYND Prompt Phylogeny API running on port ${config.port}`);
    console.log(`📚 Documentation available at http://localhost:${config.port}/documentation`);
  } catch (err) {
    server.log.error(err);
    await prisma.$disconnect();
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully');
  await server.close();
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully');
  await server.close();
  await prisma.$disconnect();
  process.exit(0);
});

start();
