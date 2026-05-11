# System Architecture

## Overview

MYND Prompt Phylogeny is a modern, cloud-native SaaS platform built on a microservices-inspired monorepo architecture. The system follows clean architecture principles with clear separation between presentation, business logic, and data layers.

## System Design Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            Client Layer                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────────────────┐  │
│  │  Web Browser    │  │  Mobile Browser │  │      API Clients           │  │
│  │  (SvelteKit)    │  │  (Responsive)   │  │  (SDK / cURL / Postman)   │  │
│  └─────────────────┘  └─────────────────┘  └────────────────────────────┘  │
│          │                      │                        │                  │
└──────────┼──────────────────────┼────────────────────────┼──────────────────┘
           │                      │                        │
           ▼                      ▼                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Gateway Layer                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                        Nginx / Cloudflare                             │   │
│  │  SSL Termination • CDN • WAF • Rate Limiting • Load Balancing        │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│          │                      │                        │                  │
└──────────┼──────────────────────┼────────────────────────┼──────────────────┘
           │                      │                        │
           ▼                      ▼                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          Application Layer                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                        Frontend (SvelteKit)                          │   │
│  │  Pages • Components • Stores • D3.js Visualization • API Client      │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                                    ▼                                        │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                         Backend (Fastify)                            │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │                   API Controllers                              │  │   │
│  │  │  Auth • Users • Lineages • Prompts • Phylogeny • Hybrids       │  │   │
│  │  └────────────────────────────────────────────────────────────────┘  │   │
│  │                                    │                                 │   │
│  │                                    ▼                                 │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │                 Core Services & Engines                         │  │   │
│  │  │  ┌──────────────────┐  ┌──────────────────────────────────┐    │  │   │
│  │  │  │  Auth Service    │  │    Phylogeny Engine               │    │  │   │
│  │  │  │  User Service    │  │  • Tree Construction              │    │  │   │
│  │  │  │  Billing Service │  │  • DNA Fingerprinting             │    │  │   │
│  │  │  │  Webhook Service │  │  • Fitness Scoring                │    │  │   │
│  │  │  └──────────────────┘  │  • Convergent Evolution Detection │    │  │   │
│  │  │                        │  • Outlier Detection              │    │  │   │
│  │  │                        └──────────────────────────────────┘    │  │   │
│  │  │  ┌────────────────────────────────────────────────────────┐    │  │   │
│  │  │  │              Cross-Breeding Engine                     │    │  │   │
│  │  │  │  • Semantic Crossover • Mutation Operators             │    │  │   │
│  │  │  │  • Fitness Prediction • Evolution Simulation           │    │  │   │
│  │  │  └────────────────────────────────────────────────────────┘    │  │   │
│  │  └────────────────────────────────────────────────────────────────┘  │   │
│  │                                    │                                 │   │
│  │                                    ▼                                 │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │                   Worker Queues (BullMQ)                       │  │   │
│  │  │  Embedding Generation • Phylogenetic Analysis • Webhooks       │  │   │
│  │  └────────────────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
└────────────────────────────────────┼────────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            Data Layer                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐   │
│  │   PostgreSQL 16  │  │      Redis 7     │  │      TimescaleDB         │   │
│  │  (Relational)    │  │    (Caching)     │  │    (Time-series)         │   │
│  │  • Users         │  │  • Sessions      │  │  • Evolution Metrics     │   │
│  │  • Organizations │  │  • Rate Limits   │  │  • Fitness History       │   │
│  │  • Lineages      │  │  • Job Queue     │  │  • API Usage Analytics   │   │
│  │  • Prompts       │  │  • Cached Data   │  │                          │   │
│  │  • Nodes         │  └──────────────────┘  └──────────────────────────┘   │
│  │  • Fossils       │                                                        │
│  │  • Permissions   │  ┌──────────────────────────────────────────────────┐   │
│  └──────────────────┘  │                    ChromaDB                      │   │
│                        │              (Vector Database)                    │   │
│                        │  • Prompt Embeddings • Semantic Search            │   │
│                        │  • Similarity Queries • Clustering                │   │
│                        └──────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. Phylogeny Engine

The heart of the system - implements groundbreaking algorithms for tracking prompt evolution:

#### PhylogeneticTreeConstructor
- **Algorithm**: UPGMA (Unweighted Pair Group Method with Arithmetic Mean)
- **Distance Metric**: Combined cosine + euclidean distance normalized
- **Clustering**: Hierarchical agglomerative clustering
- **Output**: Tree structure with branch lengths representing evolutionary distance

#### PromptDNAFingerprinter
- **Embedding Model**: all-MiniLM-L6-v2 (384 dimensions)
- **Hashing**: Locality-Sensitive Hashing (LSH) with 64-bit fingerprints
- **Similarity**: Hamming distance between fingerprints preserves semantic similarity

#### ConvergentEvolutionDetector
- **Method**: Density-based spatial clustering
- **Threshold**: Configurable (default 0.92 cosine similarity)
- **Detection**: Identifies nodes from different branches with high semantic similarity

#### OutlierDetector
- **Algorithm**: Isolation Forest on embedding spaces
- **Purpose**: Detect "missing link" prompts that don't fit evolutionary patterns

### 2. Cross-Breeding Engine

Genetic algorithm-inspired prompt evolution:

#### Semantic Crossover
- Section-aware recombination preserving prompt structure
- Type-based section alignment (instructions, constraints, examples, output)
- Importance-weighted section selection

#### Mutation Operators
- Synonym replacement for instruction vocabulary
- Emphasis marker addition/removal
- Section reordering (temperature-controlled)

#### Fitness Prediction
- Parent compatibility score
- Structural optimization metrics
- Mutation rate optimization

## Database Schema Design

### PostgreSQL (Relational)

```
organizations
├── id (UUID)
├── name, slug
├── plan (free/pro/enterprise)
├── stripe_customer_id
└── metadata (JSONB)

users
├── id (UUID)
├── email, name, password_hash
├── oauth_ids (google_id, github_id)
├── organization_id
├── role
└── metadata

lineages
├── id (UUID)
├── name, description
├── organization_id
├── root_prompt_id
└── metadata

prompts
├── id (UUID)
├── name, content
├── lineage_id, parent_id (self-referential)
├── version, fingerprint
├── created_by
└── metadata

phylogenetic_nodes
├── id (UUID)
├── prompt_id, lineage_id
├── parent_id (self-referential)
├── depth, branch_length, evolutionary_distance
├── fitness_score (JSONB)
└── node_metadata (JSONB)
```

### TimescaleDB (Time-series)

Hypertable for high-volume metrics:
- `evolution_metrics` - Daily lineage evolution statistics
- `fitness_metrics` - Per-prompt fitness over time
- `similarity_metrics` - Pairwise similarity tracking
- `api_usage` - API call analytics with continuous aggregates

### ChromaDB (Vector)

Collection schema:
- **ID**: prompt UUID
- **Embedding**: 384-dimensional all-MiniLM-L6-v2
- **Metadata**: { lineage_id, version, fingerprint, created_at }

## API Design

RESTful API following OpenAPI 3.0 specification:

```
/api/v1
├── /auth
│   ├── POST /login
│   ├── POST /register
│   ├── GET  /google
│   ├── GET  /github
│   └── POST /refresh
├── /users
│   ├── GET    /me
│   ├── PATCH  /me
│   └── GET    /api-keys
├── /organizations
│   ├── GET    /
│   ├── PATCH  /
│   └── GET    /metrics
├── /lineages
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   └── GET    /:id/tree
├── /prompts
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   └── POST   /:id/compare
├── /phylogeny
│   ├── POST   /analyze
│   ├── GET    /:lineageId/tree
│   ├── GET    /:lineageId/convergence
│   └── GET    /:lineageId/outliers
├── /hybrids
│   ├── POST   /breed
│   ├── POST   /mutate
│   └── POST   /simulate
└── /billing
    ├── GET    /plans
    ├── POST   /checkout
    ├── POST   /webhook
    └── GET    /invoices
```

## Security Architecture

### Authentication Flow
1. **JWT Tokens**: Short-lived access tokens (15min) + refresh tokens (7d)
2. **OAuth2**: Google/GitHub social login with PKCE
3. **API Keys**: HMAC-SHA256 hashed keys with prefix lookup

### Authorization
1. **RBAC**: Owner → Admin → Member → Viewer roles
2. **Row-Level Security**: PostgreSQL RLS policies for organization isolation
3. **Lineage Permissions**: Granular per-lineage access control

### Infrastructure Security
1. **Helmet.js**: Security headers (CSP, HSTS, XSS protection)
2. **CORS**: Strict origin whitelisting
3. **Rate Limiting**: Per-user/IP rate limits
4. **Input Validation**: Zod schemas for all API inputs

## Deployment Architecture

### Docker Multi-Stage Builds
- **Builder Stage**: Node.js + TypeScript compilation
- **Production Stage**: Alpine-based Node.js with only production dependencies

### Container Orchestration
- **Frontend**: Node.js adapter, stateless, horizontally scalable
- **Backend**: Fastify server, stateless, horizontally scalable
- **Workers**: Separate deployment for background processing
- **Databases**: Managed services recommended for production

### CI/CD Pipeline (GitHub Actions)
1. **Test**: Lint → Type check → Unit tests → Integration tests
2. **Security**: npm audit → Trivy vulnerability scan
3. **Build**: Docker images with layer caching
4. **Deploy**: Staging → Production with health checks

## Scalability Considerations

### Horizontal Scaling
- Frontend/Backend: Stateless, scale behind load balancer
- Workers: Scale based on queue depth

### Database Scaling
- PostgreSQL: Read replicas for heavy query workloads
- Redis: Cluster mode for high cache throughput
- ChromaDB: Distributed deployment with replication

### Performance Optimizations
- Embedding batching and caching
- Phylogenetic tree pre-computation
- Time-series rollups with continuous aggregates
- CDN caching for static assets

---

*This architecture is designed to scale from a single developer to enterprise-grade deployment serving millions of prompt evolutions.*
