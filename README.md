<div align="center">
  <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=400&fit=crop" alt="MYND Prompt Phylogeny" width="100%" style="border-radius: 12px; margin-bottom: 20px;">

  <h1>🧬 MYND Prompt Phylogeny</h1>

  <p>
    <strong>The world's first prompt and agent evolutionary lineage tracking system</strong>
  </p>

  <p>
    Biological phylogenetics applied to AI prompt engineering
  </p>

  <p>
    <a href="#features">Features</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#documentation">Documentation</a> •
    <a href="#contributing">Contributing</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
  </p>
</div>

---

## 🎯 Vision

MYND Prompt Phylogeny is a phylogenetic tree system for AI development - tracking the evolution, branching, and divergence of prompts and agents over time. This is biological phylogenetics applied to AI prompt engineering.

Just as biologists use phylogenetic trees to trace the evolutionary history of species, MYND helps AI developers trace the evolutionary history of their prompts and agents.

## ✨ Features

### Core Phylogeny Engine
- **Phylogenetic Tree Construction** - Hierarchical clustering with evolutionary distance metrics
- **Prompt DNA Fingerprinting** - Semantic embeddings with vector similarity hashing
- **Fitness Scoring Engine** - Real-world task performance metrics (accuracy, latency, token efficiency)
- **Cross-Breeding Engine** - Prompt hybrid generation using semantic recombination
- **Convergent Evolution Detection** - Vector similarity clustering with tree reconciliation
- **Fossil Record Versioning** - Full semantic diff with embedding cosine distance
- **Outlier Detection** - "Missing link" prompts using isolation forests

### Full Stack Platform
- **Interactive Phylogenetic Tree Viewer** - D3.js force-directed layout with zoom/pan
- **Prompt DNA Comparison** - Side-by-side semantic diff with similarity scores
- **Cross-Breeding Lab** - AI-generated prompt hybrids with fitness simulation
- **Fossil Record Browser** - Version timeline with one-click restoration
- **Team Collaboration** - Lineage-level permission controls
- **GitHub Integration** - Prompt evolution tracking in codebases
- **REST API** - Automated prompt lineage tracking
- **Webhook Notifications** - Significant evolutionary events

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20.x
- Git

### One-Command Start

```bash
# Clone the repository
git clone https://github.com/mynd-ai/mynd-prompt-phylogeny.git
cd mynd-prompt-phylogeny

# Start the entire platform
docker-compose up --build
```

### Access the Platform
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/documentation

### Development Setup

```bash
# Install dependencies
npm install

# Start backend (port 8080)
npm run dev:backend

# In another terminal, start frontend (port 5173)
npm run dev:frontend
```

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        MYND Prompt Phylogeny                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐  ┌──────────────────────────────────────────┐  │
│  │   Frontend  │  │              Backend                     │  │
│  │  SvelteKit  │  │  Fastify + TypeScript                    │  │
│  │  Tailwind   │  │  ┌────────────────────────────────────┐  │  │
│  │  D3.js      │  │  │    Phylogeny Engine Algorithms     │  │  │
│  └─────────────┘  │  └────────────────────────────────────┘  │  │
│         │         │  ┌────────────────────────────────────┐  │  │
│         │         │  │      Cross-Breeding Engine         │  │  │
│         │         │  └────────────────────────────────────┘  │  │
│         │         └──────────────────────────────────────────┘  │
│         │                           │                           │
│         ▼                           ▼                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                       Databases                          │  │
│  ├──────────┬──────────┬──────────────┬───────────────────┤  │
│  │PostgreSQL│  Redis   │  TimescaleDB │     ChromaDB      │  │
│  │(Relational)│(Cache) │(Time-series) │(Vector Embeddings)│  │
│  └──────────┴──────────┴──────────────┴───────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design.

## 📚 Documentation

- **[README.md](./README.md)** - Project overview and quick start
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System design and component diagrams
- **[API.md](./API.md)** - Complete REST API endpoint documentation
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide
- **[USER_GUIDE.md](./USER_GUIDE.md)** - Feature walkthroughs and tutorials

## 🧪 Core Algorithms

### Phylogenetic Tree Construction
Uses UPGMA (Unweighted Pair Group Method with Arithmetic Mean) algorithm with cosine distance between embedding vectors to construct hierarchical evolutionary trees.

### Prompt DNA Fingerprinting
```typescript
// Generate semantic fingerprint
const fingerprint = PromptDNAFingerprinter.generateFingerprint(embedding);

// Calculate similarity
const similarity = PromptDNAFingerprinter.fingerprintSimilarity(fp1, fp2);
```

### Semantic Cross-Breeding
```typescript
const hybrid = PromptCrossBreedingEngine.crossBreed(
  parentAContent,
  parentBContent,
  embeddingA,
  embeddingB,
  { mutationRate: 0.15, temperature: 0.7 }
);
```

## 🛠 Technology Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | SvelteKit 2.x, TypeScript, Tailwind CSS 3.x, D3.js v7, Lucide Icons |
| **Backend** | Node.js 20.x, Fastify 4.x, TypeScript, BullMQ, Stripe |
| **Databases** | PostgreSQL 16, Redis 7, TimescaleDB, ChromaDB |
| **ML/AI** | all-MiniLM-L6-v2, Transformers.js, ml-distance |
| **Infrastructure** | Docker, Docker Compose, GitHub Actions, JWT, OAuth2 |

## 📊 Screenshots

### Phylogenetic Tree Viewer
Interactive D3.js visualization showing the complete evolutionary lineage of prompts with fitness-based node coloring.

### DNA Comparison
Side-by-side semantic comparison with cosine similarity scores and detailed change analysis.

### Cross-Breeding Lab
AI-powered prompt evolution with fitness prediction and evolutionary parameters.

## 🔒 Security

- JWT + OAuth2 (Google/GitHub) authentication
- API keys with fine-grained permissions
- RBAC (Role-Based Access Control)
- Row-level security in PostgreSQL
- Rate limiting
- Helmet.js security headers
- CORS protection

## 💳 Pricing Tiers

| Feature | Free | Pro | Enterprise |
|---------|------|-----|------------|
| Lineages | 3 | Unlimited | Unlimited |
| Prompts per Lineage | 50 | Unlimited | Unlimited |
| DNA Fingerprinting | Basic | Advanced | Advanced |
| Cross-Breeding | - | ✓ | ✓ |
| API Access | - | ✓ | ✓ |
| Support | Community | Priority | Dedicated |
| SSO | - | - | ✓ |

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Biological phylogenetics research that inspired this work
- OpenAI and the transformer research community
- D3.js for the incredible visualization capabilities
- All contributors to the open-source ML ecosystem

---

<div align="center">
  <p>
    Built with 🧬 by <strong>MYND AI Conglomerate</strong>
  </p>
  <p>
    <em>Evolution is not just for biology anymore</em>
  </p>
</div>
