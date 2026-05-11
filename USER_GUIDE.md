# User Guide

## Welcome to MYND Prompt Phylogeny!

This guide will walk you through all the features and capabilities of the world's first prompt evolutionary tracking system.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Creating Your First Lineage](#creating-your-first-lineage)
3. [Phylogenetic Tree Viewer](#phylogenetic-tree-viewer)
4. [Prompt DNA Comparison](#prompt-dna-comparison)
5. [Cross-Breeding Lab](#cross-breeding-lab)
6. [Fossil Record Browser](#fossil-record-browser)
7. [Team Collaboration](#team-collaboration)
8. [API Integration](#api-integration)

---

## Getting Started

### Sign Up

1. Visit https://app.mynd-phylogeny.com
2. Choose one of the following:
   - **Email & Password**: Enter your work email and create a secure password
   - **Google OAuth**: Click "Continue with Google" for one-click signup
   - **GitHub OAuth**: Click "Continue with GitHub" to connect with your developer account

3. Your organization will be automatically created with you as the Owner.

### Dashboard Overview

After logging in, you'll see the main dashboard:

- **Lineage Statistics**: Total lineages, prompts, and average fitness score
- **Recent Activity**: Timeline of prompt creations, modifications, and evolutionary events
- **Evolutionary Insights**: AI-generated insights about your prompt evolution patterns
- **Quick Actions**: Buttons for common operations (create lineage, import prompts, etc.)

---

## Creating Your First Lineage

### What is a Lineage?

A lineage is a collection of related prompts that form an evolutionary family tree. Think of it as a "species" of prompts that share a common ancestor.

### Step 1: Create a New Lineage

1. Click the **"Create Lineage"** button on the dashboard
2. Fill in the details:
   - **Name**: Give your lineage a descriptive name (e.g., "Customer Support Prompts")
   - **Description**: Explain what this lineage is for
   - **Tags**: Add optional tags for organization
3. Click **"Create Lineage"**

### Step 2: Add Your First Prompt

1. From the lineage page, click **"Add Prompt"**
2. Enter your prompt details:
   - **Name**: Version name (e.g., "Support Agent v1")
   - **Content**: The actual prompt text
   - **Description**: What changed in this version
3. Click **"Save Prompt"**

The system will automatically:
- Generate a DNA fingerprint for your prompt
- Calculate initial fitness metrics
- Position it as the root of your phylogenetic tree

### Step 3: Import Existing Prompts

To import prompts from existing files:

1. Click **"Import Prompts"** from the lineage page
2. Upload a JSON/CSV file or paste prompts directly
3. Map your columns to our fields
4. Click **"Import"**

The system will automatically build the evolutionary tree based on semantic similarity!

---

## Phylogenetic Tree Viewer

### Understanding the Tree

The phylogenetic tree visualizes how your prompts have evolved over time:

- **Nodes**: Each circle represents a prompt version
- **Node Size**: Larger nodes = higher fitness score
- **Node Color**: Green = high fitness, Blue = medium, Gray = low
- **Branches**: Lines represent parent-child relationships
- **Branch Length**: Longer branches = greater evolutionary change

### Interactive Controls

| Action | How to Perform |
|--------|----------------|
| **Zoom** | Scroll mouse wheel up/down |
| **Pan** | Click and drag the background |
| **Inspect Node** | Click on any node to see details |
| **View Prompt** | Double-click a node to open the prompt editor |
| **Compare Nodes** | Shift-click two nodes to compare them |
| **Reset View** | Click "Reset View" button in top-right |

### Node Details Panel

When you click a node, you'll see:
- Prompt name and version number
- DNA fingerprint (64-bit hex)
- Fitness score breakdown (accuracy, latency, token efficiency)
- Mutation rate from parent
- Evolutionary distance metrics
- Creation date and author

---

## Prompt DNA Comparison

### What is DNA Fingerprinting?

Every prompt gets a unique 64-bit "DNA fingerprint" generated from its semantic embedding. This fingerprint preserves similarity - prompts with similar semantics will have similar fingerprints!

### Comparing Two Prompts

1. Go to the **"DNA Comparison"** page
2. Select **Prompt A** and **Prompt B** from the dropdowns
3. Click **"Compare"**

### Understanding the Results

#### Similarity Scores

| Metric | Range | Interpretation |
|--------|-------|----------------|
| **Cosine Similarity** | 0-1 | >0.9 = Very similar, 0.7-0.9 = Somewhat similar, <0.7 = Different |
| **Euclidean Distance** | 0-∞ | Lower = more similar |
| **Overall Change** | 0-1 | >0.5 = Major rewrite, 0.2-0.5 = Moderate changes, <0.2 = Minor tweaks |

#### Semantic Change Visualization

The diff view shows:
- **Green highlights**: Added content
- **Red highlights**: Removed content
- **Yellow highlights**: Modified content
- **Significance score**: How impactful each change is

#### Fingerprint Visualization

Side-by-side binary fingerprint visualization shows exactly which bits changed between versions.

---

## Cross-Breeding Lab

### What is Cross-Breeding?

Cross-breeding uses genetic algorithm techniques to create new prompt variations by combining the best parts of two parent prompts.

### Creating Your First Hybrid

1. Go to the **"Cross-Breeding Lab"**
2. **Select Parent A**: Choose a high-performing prompt
3. **Select Parent B**: Choose another prompt with different strengths
4. **Adjust Parameters**:

   | Parameter | Range | Recommendation |
   |-----------|-------|----------------|
   | **Mutation Rate** | 0-0.5 | 0.1-0.2 for most cases |
   | **Crossover Points** | 1-5 | 2-3 for balanced recombination |
   | **Temperature** | 0-1 | 0.7 for creative exploration |
   | **Preserve Structure** | On/Off | Keep ON for structured prompts |

5. Click **"Generate Hybrid"**

### Understanding the Output

Each hybrid includes:
- **Generated Content**: The new hybrid prompt
- **Recombination Points**: Where the crossover occurred
- **Predicted Fitness**: AI-estimated performance score
- **Generation Method**: Crossover + mutation details

### Evolution Simulation

For advanced users:
1. Click **"Evolution Simulation"**
2. Set number of **Generations** (1-10)
3. Set **Population Size** (5-20)
4. Click **"Run Simulation"**

The system will simulate multiple generations of evolution with natural selection, showing you the fitness improvement over each generation!

---

## Fossil Record Browser

### What is the Fossil Record?

Every time you modify a prompt, MYND automatically creates a "fossil" - an immutable snapshot of the prompt at that version.

### Browsing Version History

1. Open any prompt
2. Click the **"Fossil Record"** tab
3. Browse the timeline of all versions

### Timeline Features

- **Visual Timeline**: Chronological view of all changes
- **Change Descriptions**: What was modified in each version
- **Author Information**: Who made each change
- **Semantic Change Score**: How much the prompt evolved

### Restoring from Fossil

If you want to revert to an older version:

1. Find the version you want in the fossil record
2. Click **"Restore This Version"**
3. Confirm the action

The old version will be restored as a **new prompt** (not overwriting existing work), preserving the complete evolutionary history.

---

## Team Collaboration

### Inviting Team Members

1. Go to **"Team Management"**
2. Click **"Invite Member"**
3. Enter their email address
4. Select their role:

   | Role | Permissions |
   |------|-------------|
   | **Owner** | Full access, billing, delete organization |
   | **Admin** | Manage team, all features |
   | **Member** | Create/edit prompts, view all |
   | **Viewer** | Read-only access |

5. Click **"Send Invitation"**

### Lineage-Level Permissions

For fine-grained control:
1. Open any lineage
2. Go to **"Permissions"** tab
3. Add specific team members
4. Set custom access levels for that lineage only

### Real-Time Collaboration

Multiple team members can work simultaneously:
- See who's viewing/editing each prompt
- Live updates when prompts are modified
- Conflict resolution for concurrent edits
- Activity feed showing all team actions

---

## API Integration

### Getting an API Key

1. Go to **"Account Settings"** → **"API Keys"**
2. Click **"Create API Key"**
3. Name your key (e.g., "Production Integration")
4. Set permissions and expiration
5. Copy your key immediately (it won't be shown again!)

### Making Your First API Call

```bash
curl "https://api.mynd-phylogeny.com/v1/lineages" \
  -H "X-API-Key: mynd_sk_your_api_key_here"
```

### Common Integration Patterns

#### 1. Automated Prompt Version Tracking

```javascript
// After each prompt change in your system, call:
await fetch('https://api.mynd-phylogeny.com/v1/prompts', {
  method: 'POST',
  headers: { 'X-API-Key': API_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: `Prompt v${version}`,
    content: newPromptContent,
    lineageId: LINEAGE_ID,
    parentId: previousPromptId
  })
});
```

#### 2. Fitness Data Integration

```javascript
// After running prompt evaluations:
await fetch('https://api.mynd-phylogeny.com/v1/prompts/{id}/fitness', {
  method: 'POST',
  body: JSON.stringify({
    accuracy: 0.92,
    latency: 0.85,
    tokenEfficiency: 0.78,
    userRating: 0.95
  })
});
```

#### 3. Webhook Notifications

```javascript
// Set up webhook to receive evolutionary events:
await fetch('https://api.mynd-phylogeny.com/v1/webhooks', {
  method: 'POST',
  body: JSON.stringify({
    url: 'https://your-api.com/mynd-webhook',
    events: ['phylogeny.tree_updated', 'fitness.threshold_reached']
  })
});
```

---

## Best Practices

### 1. Organize Lineages Logically
- Create separate lineages for different use cases (support, sales, engineering)
- Don't mix unrelated prompt types in the same lineage

### 2. Version Frequently
- Save versions often, even for small changes
- The more data points, the better the evolutionary analysis

### 3. Use Descriptive Names
- Include version numbers: "Support Agent v3.2"
- Include change summary: "Support Agent v3.2 - Added refund policy"

### 4. Cross-Breed Strategically
- Cross prompts with complementary strengths
- Don't just cross your two best prompts (diversity = innovation)

### 5. Review Convergence Alerts
- Convergent evolution often indicates "local maxima"
- These are great starting points for new exploration branches

---

## Troubleshooting

### Common Issues

**Q: My tree looks messy/unstructured**
- A: Make sure parent-child relationships are set correctly when creating prompts. The system can auto-infer, but explicit is better.

**Q: DNA similarity seems off**
- A: The fingerprint captures semantic, not lexical similarity. Two prompts with different words but same meaning will have high similarity.

**Q: Cross-breeding produces garbage**
- A: Lower the mutation rate and increase temperature. Preserve structure for complex prompts.

### Support

- **Documentation**: https://docs.mynd-phylogeny.com
- **Email**: support@mynd-phylogeny.com
- **Discord**: Join our community server for tips and tricks
- **Enterprise**: Dedicated support channel for Enterprise customers

---

## Advanced Features (Pro/Enterprise)

### GitHub Integration
- Automatically track prompt changes in your codebase
- Sync with .txt/.json prompt files in your repo
- Auto-build trees from git history

### Advanced Analytics
- Fitness trend reports
- Team productivity metrics
- ROI calculation for prompt engineering
- Custom dashboards

### SSO & Enterprise Security
- SAML/SCIM integration
- Audit logs
- Data residency options
- Dedicated infrastructure

---

*Happy evolving! 🧬*
