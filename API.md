# API Documentation

## Base URL

```
Production: https://api.mynd-phylogeny.com/v1
Development: http://localhost:8080/api/v1
```

## Authentication

### JWT Authentication

Most endpoints require a valid JWT token in the Authorization header:

```bash
Authorization: Bearer <your-jwt-token>
```

### API Key Authentication

For server-to-server integration, use API keys:

```bash
X-API-Key: mynd_sk_xxxxxxxxxxxxxxxx
```

## OpenAPI Specification

Full interactive documentation is available at:
- **Development**: http://localhost:8080/documentation
- **Production**: https://api.mynd-phylogeny.com/documentation

---

## Authentication Endpoints

### Register a new user

```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "organizationName": "My AI Team"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "organizationId": "uuid"
  },
  "token": "jwt-token",
  "refreshToken": "refresh-token"
}
```

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### OAuth - Google

```http
GET /api/v1/auth/google
```

Redirects to Google OAuth consent screen.

### OAuth - GitHub

```http
GET /api/v1/auth/github
```

Redirects to GitHub OAuth consent screen.

### Refresh Token

```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

---

## Lineages Endpoints

### List all lineages

```http
GET /api/v1/lineages?page=1&limit=20
Authorization: Bearer <token>
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Customer Support Prompts",
      "description": "Evolution of our support agent prompts",
      "promptCount": 47,
      "averageFitness": 0.87,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "totalPages": 1
  }
}
```

### Create a new lineage

```http
POST /api/v1/lineages
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Customer Support Prompts",
  "description": "Evolution of our support agent prompts",
  "metadata": {
    "department": "support",
    "model": "gpt-4"
  }
}
```

### Get a specific lineage

```http
GET /api/v1/lineages/:id
Authorization: Bearer <token>
```

### Update a lineage

```http
PATCH /api/v1/lineages/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description"
}
```

### Delete a lineage

```http
DELETE /api/v1/lineages/:id
Authorization: Bearer <token>
```

### Get phylogenetic tree for a lineage

```http
GET /api/v1/lineages/:id/tree?algorithm=hierarchical
Authorization: Bearer <token>
```

**Query Parameters:**
- `algorithm`: `hierarchical` | `nj` | `upgma` (default: `hierarchical`)
- `clusteringThreshold`: Number between 0 and 1 (default: 0.85)

**Response:**
```json
{
  "id": "tree-uuid",
  "lineageId": "lineage-uuid",
  "name": "Customer Support Phylogeny",
  "rootNodeId": "node-uuid",
  "nodes": [
    {
      "id": "node-uuid",
      "promptId": "prompt-uuid",
      "parentId": null,
      "children": ["node-uuid-2", "node-uuid-3"],
      "depth": 0,
      "branchLength": 0,
      "evolutionaryDistance": 0,
      "fitnessScore": {
        "overall": 0.92,
        "accuracy": 0.95,
        "latency": 0.88,
        "tokenEfficiency": 0.85,
        "userRating": 0.90
      },
      "fingerprint": "a1b2c3d4e5f6...",
      "metadata": {
        "generation": 0,
        "mutationRate": 0,
        "recombinationEvents": 0,
        "convergentEvolution": false
      }
    }
  ],
  "algorithm": "hierarchical",
  "clusteringThreshold": 0.85,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## Prompts Endpoints

### List prompts in a lineage

```http
GET /api/v1/prompts?lineageId=:lineageId&page=1&limit=50
Authorization: Bearer <token>
```

### Create a new prompt

```http
POST /api/v1/prompts
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Support Agent v3",
  "content": "You are a helpful customer support agent...",
  "description": "Third iteration with improved empathy",
  "lineageId": "lineage-uuid",
  "parentId": "parent-prompt-uuid",
  "metadata": {
    "tested": true,
    "author": "john@example.com"
  }
}
```

**Response:**
```json
{
  "id": "prompt-uuid",
  "name": "Support Agent v3",
  "version": 3,
  "fingerprint": "a1b2c3d4e5f6...",
  "lineageId": "lineage-uuid",
  "parentId": "parent-prompt-uuid",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Get a specific prompt

```http
GET /api/v1/prompts/:id
Authorization: Bearer <token>
```

### Compare two prompts

```http
POST /api/v1/prompts/:id/compare
Authorization: Bearer <token>
Content-Type: application/json

{
  "compareWithId": "other-prompt-uuid"
}
```

**Response:**
```json
{
  "promptAId": "prompt-id-1",
  "promptBId": "prompt-id-2",
  "cosineSimilarity": 0.87,
  "euclideanDistance": 0.34,
  "overallChangeScore": 0.13,
  "semanticChanges": [
    {
      "type": "modification",
      "section": "Line 5",
      "oldValue": "Be professional",
      "newValue": "Be empathetic and professional",
      "significance": 0.45
    },
    {
      "type": "addition",
      "section": "Line 12",
      "newValue": "Always offer a refund option",
      "significance": 0.8
    }
  ],
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Phylogeny Endpoints

### Analyze lineage and build phylogenetic tree

```http
POST /api/v1/phylogeny/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "lineageId": "lineage-uuid",
  "algorithm": "upgma",
  "clusteringThreshold": 0.85
}
```

**This is an async endpoint - returns job ID**

**Response:**
```json
{
  "jobId": "job-uuid",
  "status": "processing",
  "estimatedTimeMs": 5000
}
```

### Check job status

```http
GET /api/v1/phylogeny/jobs/:jobId
Authorization: Bearer <token>
```

### Detect convergent evolution

```http
GET /api/v1/phylogeny/:lineageId/convergence?threshold=0.92
Authorization: Bearer <token>
```

**Response:**
```json
{
  "events": [
    {
      "id": "conv-uuid",
      "clusterId": "cluster_1",
      "nodeIds": ["node-1", "node-5", "node-12"],
      "similarityScore": 0.94,
      "description": "Detected convergent evolution across 3 different branches",
      "detectedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Detect outlier prompts ("missing links")

```http
GET /api/v1/phylogeny/:lineageId/outliers?threshold=0.95
Authorization: Bearer <token>
```

**Response:**
```json
{
  "outliers": [
    {
      "nodeId": "node-uuid",
      "outlierScore": 0.97,
      "description": "Potential 'missing link' detected - 97% divergence from lineage pattern"
    }
  ]
}
```

---

## Hybrid Breeding Endpoints

### Cross-breed two prompts

```http
POST /api/v1/hybrids/breed
Authorization: Bearer <token>
Content-Type: application/json

{
  "parentAId": "prompt-uuid-1",
  "parentBId": "prompt-uuid-2",
  "params": {
    "mutationRate": 0.15,
    "crossoverPoints": 2,
    "temperature": 0.7,
    "preserveStructure": true
  }
}
```

**Response:**
```json
{
  "id": "hybrid-uuid",
  "parentAId": "prompt-uuid-1",
  "parentBId": "prompt-uuid-2",
  "content": "Hybrid prompt content...",
  "recombinationPoints": [145, 387],
  "mutationRate": 0.15,
  "predictedFitness": 0.89,
  "generationMethod": "crossover",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Mutate a single prompt

```http
POST /api/v1/hybrids/mutate
Authorization: Bearer <token>
Content-Type: application/json

{
  "promptId": "prompt-uuid",
  "params": {
    "mutationRate": 0.25,
    "temperature": 0.8
  }
}
```

### Simulate evolution

```http
POST /api/v1/hybrids/simulate
Authorization: Bearer <token>
Content-Type: application/json

{
  "initialPromptIds": ["prompt-1", "prompt-2"],
  "generations": 5,
  "populationSize": 10
}
```

**Response:**
```json
{
  "evolutionHistory": [
    {
      "generation": 1,
      "population": [...],
      "averageFitness": 0.72,
      "bestFitness": 0.81
    },
    {
      "generation": 5,
      "population": [...],
      "averageFitness": 0.88,
      "bestFitness": 0.94
    }
  ]
}
```

---

## Fossil Records Endpoints

### Get fossil record for a prompt

```http
GET /api/v1/fossils?promptId=:promptId&page=1&limit=20
Authorization: Bearer <token>
```

**Response:**
```json
{
  "data": [
    {
      "id": "fossil-uuid",
      "promptId": "prompt-uuid",
      "version": 2,
      "content": "Old prompt content...",
      "fingerprint": "old-fingerprint...",
      "changeDescription": "Added empathy section",
      "createdBy": "user-uuid",
      "createdAt": "2024-01-10T10:30:00Z"
    }
  ],
  "pagination": {...}
}
```

### Restore prompt from fossil

```http
POST /api/v1/fossils/:id/restore
Authorization: Bearer <token>
```

---

## Team Management Endpoints

### List team members

```http
GET /api/v1/teams/members
Authorization: Bearer <token>
```

### Invite team member

```http
POST /api/v1/teams/invite
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "colleague@example.com",
  "role": "member"
}
```

### Update member role

```http
PATCH /api/v1/teams/members/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "admin"
}
```

### Remove team member

```http
DELETE /api/v1/teams/members/:userId
Authorization: Bearer <token>
```

---

## Billing Endpoints

### Get available plans

```http
GET /api/v1/billing/plans
```

### Create checkout session

```http
POST /api/v1/billing/checkout
Authorization: Bearer <token>
Content-Type: application/json

{
  "planId": "pro",
  "successUrl": "https://app.mynd-phylogeny.com/billing/success",
  "cancelUrl": "https://app.mynd-phylogeny.com/billing/cancel"
}
```

### List invoices

```http
GET /api/v1/billing/invoices
Authorization: Bearer <token>
```

### Stripe webhook (internal)

```http
POST /api/v1/billing/webhook
```

---

## Webhook Endpoints

### List webhook endpoints

```http
GET /api/v1/webhooks
Authorization: Bearer <token>
```

### Create webhook endpoint

```http
POST /api/v1/webhooks
Authorization: Bearer <token>
Content-Type: application/json

{
  "url": "https://your-api.com/webhooks/mynd",
  "events": [
    "prompt.created",
    "phylogeny.tree_updated",
    "evolution.convergence_detected"
  ],
  "secret": "your-signing-secret"
}
```

### Available Webhook Events

| Event Type | Description |
|------------|-------------|
| `prompt.created` | A new prompt was created |
| `prompt.updated` | A prompt was modified |
| `lineage.created` | A new lineage was created |
| `phylogeny.tree_updated` | Phylogenetic tree was rebuilt |
| `evolution.convergence_detected` | Convergent evolution was detected |
| `fitness.threshold_reached` | A prompt reached fitness threshold |
| `hybrid.created` | A new hybrid prompt was generated |

---

## Rate Limits

| Tier | Requests per Minute |
|------|---------------------|
| Free | 60 |
| Pro | 500 |
| Enterprise | Custom |

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input provided",
    "details": {
      "field": "email",
      "issue": "Email format is invalid"
    }
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid authentication |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Input validation failed |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## SDK Examples

### Node.js

```javascript
const { MyndClient } = require('@mynd/phylogeny-sdk');

const client = new MyndClient({ apiKey: 'mynd_sk_...' });

// Create a lineage
const lineage = await client.lineages.create({
  name: 'My Prompts',
  description: 'My prompt evolution lineage'
});

// Create a prompt
const prompt = await client.prompts.create({
  name: 'My First Prompt',
  content: 'You are a helpful assistant...',
  lineageId: lineage.id
});

// Build phylogenetic tree
const tree = await client.phylogeny.buildTree(lineage.id);
```

### Python

```python
from mynd_phylogeny import Client

client = Client(api_key='mynd_sk_...')

# Cross-breed two prompts
hybrid = client.hybrids.breed(
    parent_a_id='prompt-1',
    parent_b_id='prompt-2',
    mutation_rate=0.15
)

print(f"Hybrid fitness: {hybrid.predicted_fitness}")
```

---

*For support or questions, contact api@mynd-phylogeny.com*
