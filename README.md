<div align="center">

<h1>🧬 MYND Prompt Phylogeny</h1>

<p><strong>Evolutionary Intelligence for Prompt Engineering</strong></p>

<p>
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square) ![MYND](https://img.shields.io/badge/MYND-Ecosystem-6366f1?style=flat-square) ![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)
</p>

<p><em>World's first prompt evolutionary lineage system — biological phylogenetics applied to AI prompt engineering</em></p>

</div>

---

> **Part of the [MYND AI Ecosystem](https://github.com/yethikrishna/mynd-platform)** — A 7-layer architecture for next-generation AI agent systems.
>
> [![MYND Ecosystem](https://img.shields.io/badge/MYND-Ecosystem-6366f1?style=for-the-badge)](https://github.com/yethikrishna/mynd-platform)

---

## Overview

MYND Prompt Phylogeny brings **biological evolutionary theory** to AI prompt engineering. Just as biologists trace the evolutionary lineage of species through phylogenetic trees, this system maps the lineage, mutation, selection, and fitness of AI prompts across generations. Track how prompts evolve, identify winning mutations, understand convergent prompt patterns, and build a complete evolutionary tree of your prompt engineering efforts.

By treating prompts as evolving organisms subject to variation, selection, and heredity, MYND Prompt Phylogeny enables systematic prompt optimization at scale — replacing guesswork with evolutionary science.

## Features

- 🌳 **Phylogenetic Tree Construction** — Build complete evolutionary trees mapping prompt ancestry, branching, and speciation events
- 🧬 **Prompt Mutation Engine** — Controlled and random mutation operators for prompt variation (crossover, point mutation, insertion, deletion)
- 📊 **Fitness Landscape Visualization** — Interactive D3.js visualizations of prompt fitness across generations with 3D force-directed graphs
- 🔍 **Lineage Tracking** — Trace every prompt back to its ancestral root with complete provenance and mutation history
- 🧪 **A/B Testing Framework** — Systematic evaluation of prompt variants against fitness functions with statistical significance
- 🗄️ **Vector-Embedded Prompt Memory** — ChromaDB-powered semantic search across all prompt generations for finding convergent patterns
- 📈 **Convergent Evolution Detection** — Identify when unrelated prompt lineages independently evolve similar effective patterns
- ⚡ **BullMQ Task Queuing** — High-throughput parallel evaluation of prompt generations with Redis-backed queues
- 🔐 **Fastify API Backend** — Production-ready REST API with JWT auth, rate limiting, Swagger docs, and CORS protection
- 🎨 **Svelte Frontend** — Reactive, performant UI with D3.js visualizations and Lucide icons
- 🐳 **Docker Deployment** — Full docker-compose setup with infrastructure-as-code for production deployments

## MYND 7-Layer Architecture

MYND Prompt Phylogeny operates at **Layer 3 — Cognitive Infrastructure**:

```
Layer 7: Application    → mynd-platform (orchestration)
Layer 6: Skills         → mynd-skill-forge (skill creation)
Layer 5: Decisions      → mynd-decision-paleontology (decision forensics)
Layer 4: Knowledge      → mynd-knowledge-paleontology (knowledge lineage)
Layer 3: Cognition  ██→ THIS PROJECT: Prompt Phylogeny (prompt evolution)
Layer 2: Models         → mynd-model-holography, mynd-model-arena
Layer 1: Synchronization→ mynd-synchron (multi-agent sync)
Layer 0: Foundation     → mynd-agent-replay (execution foundation)
```

**Role in the stack:** Provides evolutionary prompt optimization that feeds optimized prompts upward to the Knowledge and Decision layers. Prompts that survive selection become part of the knowledge fossil record.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | Svelte, TypeScript, D3.js, Lucide Svelte |
| **Backend** | Node.js, Fastify, TypeScript, Prisma ORM |
| **Database** | PostgreSQL (via Prisma), ChromaDB (vector store) |
| **Queue** | BullMQ, Redis |
| **Auth** | JWT (@fastify/jwt), bcryptjs |
| **API Docs** | Swagger / OpenAPI (@fastify/swagger-ui) |
| **DevOps** | Docker, Docker Compose, ESLint, Prettier |
| **Monorepo** | npm workspaces (backend/frontend/shared) |

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL 15+ (or use Docker)
- Redis 7+ (or use Docker)

### Installation

```bash
# Clone the repository
git clone https://github.com/yethikrishna/mynd-prompt-phylogeny.git
cd mynd-prompt-phylogeny

# Install dependencies (all packages)
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database and Redis credentials

# Start infrastructure services
docker-compose up -d postgres redis chromadb

# Run database migrations
cd backend && npx prisma migrate dev && cd ..

# Start development servers
npm run dev
# Backend runs on http://localhost:8080
# Frontend runs on http://localhost:5173
```

### Using Docker Compose (Full Stack)

```bash
docker-compose up -d
# All services start with a single command
```

### Basic Usage

1. **Seed a root prompt** — Create an initial prompt as the evolutionary ancestor
2. **Define fitness functions** — Specify evaluation criteria (accuracy, latency, task success rate)
3. **Run evolution** — The system generates mutations, evaluates fitness, and selects survivors
4. **Explore the phylogeny** — Visualize the evolutionary tree in the frontend
5. **Harvest winners** — Extract high-fitness prompts for production use

## Project Structure

```
mynd-prompt-phylogeny/
├── backend/              # Fastify API server
│   ├── src/
│   │   ├── routes/       # API route handlers
│   │   ├── services/     # Phylogeny engine, mutation, fitness
│   │   ├── lib/          # Prisma, Redis, ChromaDB clients
│   │   └── plugins/      # Fastify plugins
│   └── prisma/           # Database schema & migrations
├── frontend/             # Svelte/SvelteKit frontend
│   ├── src/
│   │   ├── lib/
│   │   │   ├── components/  # D3 visualizations, tree views
│   │   │   └── stores/      # Svelte stores for state
│   │   └── routes/          # SvelteKit routes
│   └── static/
├── shared/               # Shared TypeScript types & utilities
│   └── src/
├── infrastructure/       # Terraform/IaC for cloud deployment
├── docker-compose.yml    # Full-stack Docker composition
├── API.md                # API documentation
├── ARCHITECTURE.md       # System architecture deep-dive
├── DEPLOYMENT.md         # Deployment guide
└── USER_GUIDE.md         # End-user guide
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/prompts` | Create a new root prompt |
| `GET` | `/api/v1/phylogeny/tree` | Get the full phylogenetic tree |
| `POST` | `/api/v1/evolution/run` | Trigger an evolution cycle |
| `GET` | `/api/v1/generations/:id` | Get generation details |
| `POST` | `/api/v1/mutations` | Apply custom mutations |
| `GET` | `/api/v1/fitness/search` | Semantic search across prompts |
| `GET` | `/api/v1/convergence` | Detect convergent evolution patterns |

## Related MYND Projects

This project is part of the larger **MYND AI Ecosystem**. Explore related projects:

| Project | Description |
|---------|-------------|
| [mynd-platform](https://github.com/yethikrishna/mynd-platform) | The core MYND AI orchestration platform |
| [mynd-plan](https://github.com/yethikrishna/mynd-plan) | Hierarchical planning and task decomposition |
| [mynd-agent-replay](https://github.com/yethikrishna/mynd-agent-replay) | Agent execution replay and debugging |
| [mynd-model-arena](https://github.com/yethikrishna/mynd-model-arena) | Model comparison and benchmarking arena |
| [mynd-synchron](https://github.com/yethikrishna/mynd-synchron) | Real-time multi-agent synchronization |
| [mynd-skill-forge](https://github.com/yethikrishna/mynd-skill-forge) | AI skill creation and management platform |
| [mynd-decision-paleontology](https://github.com/yethikrishna/mynd-decision-paleontology) | Decision forensics for AI agents |
| [mynd-knowledge-paleontology](https://github.com/yethikrishna/mynd-knowledge-paleontology) | Knowledge lineage and origin tracking |

## Contributing

Contributions are welcome! We follow a phylogenetic approach to development too — ideas branch, mutate, and the best ones survive.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-mutation`)
3. Make your changes
4. Run linting and tests (`npm run lint && npm test`)
5. Commit your changes (`git commit -m 'feat: add amazing mutation operator'`)
6. Push to the branch (`git push origin feature/amazing-mutation`)
7. Open a Pull Request

Please read [ARCHITECTURE.md](ARCHITECTURE.md) and [API.md](API.md) before contributing.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<!-- SEO Keywords -->
<!--
prompt engineering, prompt evolution, phylogenetic tree, AI prompt optimization, 
prompt lineage, evolutionary algorithms, prompt mutation, fitness landscape, 
AI agent prompts, LLM prompt tuning, prompt A/B testing, semantic prompt search, 
convergent evolution AI, MYND ecosystem, prompt phylogeny, prompt fitness, 
Svelte D3 visualization, Fastify TypeScript API, ChromaDB vector store, 
BullMQ task queue, AI prompt management, evolutionary computation NLP
-->
