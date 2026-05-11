import type { FastifyInstance } from 'fastify';
import { authRoutes } from './auth.js';
import { userRoutes } from './users.js';
import { organizationRoutes } from './organizations.js';
import { lineageRoutes } from './lineages.js';
import { promptRoutes } from './prompts.js';
import { phylogenyRoutes } from './phylogeny.js';
import { hybridRoutes } from './hybrids.js';
import { fossilRoutes } from './fossils.js';
import { billingRoutes } from './billing.js';
import { teamRoutes } from './teams.js';
import { webhookRoutes } from './webhooks.js';

export async function registerRoutes(server: FastifyInstance) {
  // API prefix
  const apiPrefix = '/api/v1';

  // Register all route modules
  await server.register(authRoutes, { prefix: `${apiPrefix}/auth` });
  await server.register(userRoutes, { prefix: `${apiPrefix}/users` });
  await server.register(organizationRoutes, { prefix: `${apiPrefix}/organizations` });
  await server.register(lineageRoutes, { prefix: `${apiPrefix}/lineages` });
  await server.register(promptRoutes, { prefix: `${apiPrefix}/prompts` });
  await server.register(phylogenyRoutes, { prefix: `${apiPrefix}/phylogeny` });
  await server.register(hybridRoutes, { prefix: `${apiPrefix}/hybrids` });
  await server.register(fossilRoutes, { prefix: `${apiPrefix}/fossils` });
  await server.register(billingRoutes, { prefix: `${apiPrefix}/billing` });
  await server.register(teamRoutes, { prefix: `${apiPrefix}/teams` });
  await server.register(webhookRoutes, { prefix: `${apiPrefix}/webhooks` });

  // Root API endpoint
  server.get(`${apiPrefix}`, async () => {
    return {
      name: 'MYND Prompt Phylogeny API',
      version: '1.0.0',
      documentation: '/documentation',
      health: '/health'
    };
  });
}
