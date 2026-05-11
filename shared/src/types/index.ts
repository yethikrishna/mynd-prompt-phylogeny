// Core Domain Types for MYND Prompt Phylogeny

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  organizationId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'owner' | 'admin' | 'member' | 'viewer';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: SubscriptionPlan;
  stripeCustomerId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export interface Prompt {
  id: string;
  name: string;
  content: string;
  description?: string;
  lineageId: string;
  parentId?: string;
  version: number;
  fingerprint: string;
  embedding?: number[];
  metadata: Record<string, any>;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lineage {
  id: string;
  name: string;
  description?: string;
  organizationId: string;
  rootPromptId?: string;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface PhylogeneticNode {
  id: string;
  promptId: string;
  lineageId: string;
  parentId?: string;
  children: string[];
  depth: number;
  branchLength: number;
  evolutionaryDistance: number;
  fitnessScore: FitnessScore;
  fingerprint: string;
  metadata: NodeMetadata;
}

export interface FitnessScore {
  overall: number;
  accuracy: number;
  latency: number;
  tokenEfficiency: number;
  userRating: number;
  taskPerformance: Record<string, number>;
  lastUpdated: Date;
}

export interface NodeMetadata {
  generation: number;
  mutationRate: number;
  recombinationEvents: number;
  convergentEvolution: boolean;
  outlierScore?: number;
}

export interface PhylogeneticTree {
  id: string;
  lineageId: string;
  name: string;
  nodes: Map<string, PhylogeneticNode>;
  rootNodeId: string;
  algorithm: TreeAlgorithm;
  clusteringThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

export type TreeAlgorithm = 'hierarchical' | 'nj' | 'upgma' | 'neighbor-joining';

export interface SemanticDiff {
  promptAId: string;
  promptBId: string;
  cosineSimilarity: number;
  euclideanDistance: number;
  semanticChanges: SemanticChange[];
  overallChangeScore: number;
  timestamp: Date;
}

export interface SemanticChange {
  type: 'addition' | 'deletion' | 'modification' | 'recombination';
  section: string;
  oldValue?: string;
  newValue?: string;
  significance: number;
  embeddingDelta?: number[];
}

export interface PromptHybrid {
  id: string;
  parentAId: string;
  parentBId: string;
  content: string;
  recombinationPoints: number[];
  mutationRate: number;
  predictedFitness: number;
  generationMethod: 'crossover' | 'mutation' | 'recombination';
  createdAt: Date;
}

export interface EvolutionMetric {
  id: string;
  lineageId: string;
  timestamp: Date;
  metrics: {
    totalPrompts: number;
    activeBranches: number;
    averageFitness: number;
    diversityScore: number;
    convergenceRate: number;
    branchGrowthRate: number;
  };
}

export interface ConvergentEvolutionEvent {
  id: string;
  lineageId: string;
  nodeIds: string[];
  similarityScore: number;
  clusterId: string;
  detectedAt: Date;
  description: string;
}

export interface FossilRecord {
  id: string;
  promptId: string;
  version: number;
  content: string;
  fingerprint: string;
  embedding?: number[];
  changeDescription?: string;
  restoredFrom?: string;
  createdBy: string;
  createdAt: Date;
}

export interface WebhookEvent {
  id: string;
  eventType: WebhookEventType;
  payload: Record<string, any>;
  delivered: boolean;
  attempts: number;
  nextAttempt?: Date;
  createdAt: Date;
}

export type WebhookEventType = 
  | 'prompt.created'
  | 'prompt.updated'
  | 'lineage.created'
  | 'phylogeny.tree_updated'
  | 'evolution.convergence_detected'
  | 'fitness.threshold_reached'
  | 'hybrid.created';

export interface ApiKey {
  id: string;
  name: string;
  keyHash: string;
  prefix: string;
  userId: string;
  organizationId: string;
  permissions: string[];
  lastUsed?: Date;
  expiresAt?: Date;
  createdAt: Date;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
}
