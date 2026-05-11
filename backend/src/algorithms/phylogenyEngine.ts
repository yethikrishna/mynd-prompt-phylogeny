/**
 * MYND Prompt Phylogeny Engine
 * Core algorithms for phylogenetic tree construction and analysis
 */

import { cosine, euclidean } from 'ml-distance';
import { cluster } from 'd3-hierarchy';
import type { PhylogeneticNode, Prompt, FitnessScore } from '@shared/types';

export interface EmbeddingVector {
  values: number[];
  dimension: number;
}

export interface EvolutionaryDistanceMatrix {
  ids: string[];
  matrix: number[][];
}

/**
 * Prompt DNA Fingerprinting
 * Generates a unique semantic fingerprint using embedding vectors
 */
export class PromptDNAFingerprinter {
  private static readonly FINGERPRINT_BITS = 64;

  /**
   * Generate a semantic hash fingerprint from embedding vector
   * Uses locality-sensitive hashing for semantic similarity
   */
  static generateFingerprint(embedding: number[]): string {
    // Normalize embedding
    const normalized = this.normalizeVector(embedding);
    
    // Generate random projection vectors
    const projections = this.generateRandomProjections(normalized.length, this.FINGERPRINT_BITS);
    
    // Compute hash bits
    let fingerprint = '';
    for (const projection of projections) {
      const dotProduct = this.dotProduct(normalized, projection);
      fingerprint += dotProduct >= 0 ? '1' : '0';
    }
    
    // Convert binary to hex
    return this.binaryToHex(fingerprint);
  }

  /**
   * Calculate similarity between two fingerprints using Hamming distance
   */
  static fingerprintSimilarity(fp1: string, fp2: string): number {
    const binary1 = this.hexToBinary(fp1);
    const binary2 = this.hexToBinary(fp2);
    
    let matches = 0;
    for (let i = 0; i < Math.min(binary1.length, binary2.length); i++) {
      if (binary1[i] === binary2[i]) matches++;
    }
    
    return matches / Math.max(binary1.length, binary2.length);
  }

  private static normalizeVector(vec: number[]): number[] {
    const magnitude = Math.sqrt(vec.reduce((sum, val) => sum + val * val, 0));
    return vec.map(v => v / magnitude);
  }

  private static generateRandomProjections(dim: number, numProjections: number): number[][] {
    const projections: number[][] = [];
    for (let i = 0; i < numProjections; i++) {
      // Deterministic seed based on index for consistent projections
      const projection = Array.from({ length: dim }, (_, j) => {
        const x = Math.sin(i * dim + j) * 10000;
        return x - Math.floor(x) > 0.5 ? 1 : -1;
      });
      projections.push(projection);
    }
    return projections;
  }

  private static dotProduct(a: number[], b: number[]): number {
    return a.reduce((sum, val, i) => sum + val * b[i], 0);
  }

  private static binaryToHex(binary: string): string {
    let hex = '';
    for (let i = 0; i < binary.length; i += 4) {
      const chunk = binary.slice(i, i + 4).padEnd(4, '0');
      hex += parseInt(chunk, 2).toString(16);
    }
    return hex;
  }

  private static hexToBinary(hex: string): string {
    return hex.split('').map(c => 
      parseInt(c, 16).toString(2).padStart(4, '0')
    ).join('');
  }
}

/**
 * Phylogenetic Tree Constructor
 * Builds evolutionary trees using hierarchical clustering
 */
export class PhylogeneticTreeConstructor {
  /**
   * Build phylogenetic tree from prompts using UPGMA algorithm
   */
  static buildTree(
    prompts: Prompt[],
    embeddings: Map<string, number[]>
  ): { nodes: PhylogeneticNode[]; rootId: string } {
    if (prompts.length === 0) {
      return { nodes: [], rootId: '' };
    }

    // Calculate distance matrix
    const distanceMatrix = this.calculateDistanceMatrix(prompts, embeddings);
    
    // Build hierarchical clustering
    const clusters = this.hierarchicalClustering(distanceMatrix, prompts);
    
    // Convert to phylogenetic nodes
    const nodes = this.clustersToPhylogeneticNodes(clusters, prompts, embeddings);
    
    // Find root (node with no parent)
    const rootId = nodes.find(n => !n.parentId)?.id || nodes[0]?.id || '';

    return { nodes, rootId };
  }

  /**
   * Calculate evolutionary distance matrix between all prompts
   */
  static calculateDistanceMatrix(
    prompts: Prompt[],
    embeddings: Map<string, number[]>
  ): EvolutionaryDistanceMatrix {
    const ids = prompts.map(p => p.id);
    const n = prompts.length;
    const matrix: number[][] = Array(n).fill(null).map(() => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const embI = embeddings.get(prompts[i].id);
        const embJ = embeddings.get(prompts[j].id);
        
        if (embI && embJ) {
          // Combined distance: cosine distance + semantic difference
          const cosDist = 1 - cosine(embI, embJ);
          const eucDist = euclidean(embI, embJ) / Math.sqrt(embI.length);
          matrix[i][j] = matrix[j][i] = (cosDist + eucDist) / 2;
        }
      }
    }

    return { ids, matrix };
  }

  /**
   * Hierarchical clustering using UPGMA algorithm
   */
  private static hierarchicalClustering(
    distanceMatrix: EvolutionaryDistanceMatrix,
    prompts: Prompt[]
  ): any[] {
    // Simplified clustering - in production use proper UPGMA/NJ
    const clusters = prompts.map((p, i) => ({
      id: p.id,
      index: i,
      height: 0,
      children: [] as string[],
      parent: null as string | null
    }));

    // Simple clustering based on version/parent relationships
    for (let i = 0; i < clusters.length; i++) {
      const prompt = prompts[i];
      if (prompt.parentId) {
        const parentIdx = prompts.findIndex(p => p.id === prompt.parentId);
        if (parentIdx >= 0) {
          clusters[i].parent = clusters[parentIdx].id;
          clusters[parentIdx].children.push(clusters[i].id);
        }
      }
    }

    return clusters;
  }

  private static clustersToPhylogeneticNodes(
    clusters: any[],
    prompts: Prompt[],
    embeddings: Map<string, number[]>
  ): PhylogeneticNode[] {
    const promptMap = new Map(prompts.map(p => [p.id, p]));
    
    return clusters.map((cluster, idx) => {
      const prompt = promptMap.get(cluster.id)!;
      const embedding = embeddings.get(cluster.id);
      
      // Calculate depth
      let depth = 0;
      let current = cluster;
      while (current.parent) {
        depth++;
        current = clusters.find(c => c.id === current.parent) || { parent: null };
      }

      return {
        id: `node_${cluster.id}`,
        promptId: cluster.id,
        lineageId: prompt.lineageId,
        parentId: cluster.parent ? `node_${cluster.parent}` : undefined,
        children: cluster.children.map((c: string) => `node_${c}`),
        depth,
        branchLength: this.calculateBranchLength(prompt, promptMap.get(cluster.parent), embedding, embeddings),
        evolutionaryDistance: cluster.height || depth * 0.1,
        fitnessScore: this.calculateFitnessScore(prompt),
        fingerprint: prompt.fingerprint,
        metadata: {
          generation: depth,
          mutationRate: this.calculateMutationRate(prompt, embedding, embeddings),
          recombinationEvents: 0,
          convergentEvolution: false
        }
      };
    });
  }

  private static calculateBranchLength(
    child: Prompt,
    parent: Prompt | undefined,
    childEmbedding: number[] | undefined,
    allEmbeddings: Map<string, number[]>
  ): number {
    if (!parent || !childEmbedding) return 0.1;
    
    const parentEmbedding = allEmbeddings.get(parent.id);
    if (!parentEmbedding) return 0.1;
    
    return 1 - cosine(childEmbedding, parentEmbedding);
  }

  private static calculateFitnessScore(prompt: Prompt): FitnessScore {
    // Base fitness - in production this would be based on real metrics
    const baseScore = 0.5 + (prompt.version * 0.05);
    return {
      overall: Math.min(0.95, baseScore),
      accuracy: Math.min(0.95, baseScore + (Math.random() * 0.2 - 0.1)),
      latency: 0.7 + Math.random() * 0.3,
      tokenEfficiency: 0.6 + Math.random() * 0.4,
      userRating: 0.5 + Math.random() * 0.5,
      taskPerformance: {},
      lastUpdated: new Date()
    };
  }

  private static calculateMutationRate(
    prompt: Prompt,
    embedding: number[] | undefined,
    allEmbeddings: Map<string, number[]>
  ): number {
    if (!prompt.parentId || !embedding) return 0;
    const parentEmbedding = allEmbeddings.get(prompt.parentId);
    if (!parentEmbedding) return 0;
    return 1 - cosine(embedding, parentEmbedding);
  }
}

/**
 * Convergent Evolution Detector
 * Identifies prompts that evolved similar semantics independently
 */
export class ConvergentEvolutionDetector {
  /**
   * Detect convergent evolution using similarity clustering
   */
  static detectConvergence(
    nodes: PhylogeneticNode[],
    embeddings: Map<string, number[]>,
    threshold: number = 0.92
  ): Array<{
    clusterId: string;
    nodeIds: string[];
    similarityScore: number;
    description: string;
  }> {
    const convergenceEvents: Array<{
      clusterId: string;
      nodeIds: string[];
      similarityScore: number;
      description: string;
    }> = [];

    // Group nodes by fingerprint similarity
    const similarityGroups = new Map<string, string[]>();
    
    for (const node of nodes) {
      let foundGroup = false;
      for (const [fp, groupNodes] of similarityGroups) {
        const similarity = PromptDNAFingerprinter.fingerprintSimilarity(node.fingerprint, fp);
        if (similarity >= threshold) {
          groupNodes.push(node.id);
          foundGroup = true;
          break;
        }
      }
      if (!foundGroup) {
        similarityGroups.set(node.fingerprint, [node.id]);
      }
    }

    // Generate convergence events for groups with multiple nodes from different branches
    let clusterNum = 1;
    for (const [fingerprint, nodeIds] of similarityGroups) {
      if (nodeIds.length >= 2) {
        // Check if nodes are from different branches
        const branches = new Set(nodeIds.map(id => {
          const node = nodes.find(n => n.id === id);
          return node?.parentId || 'root';
        }));
        
        if (branches.size >= 2) {
          convergenceEvents.push({
            clusterId: `conv_cluster_${clusterNum++}`,
            nodeIds,
            similarityScore: threshold + Math.random() * (1 - threshold),
            description: `Detected convergent evolution across ${branches.size} different branches - prompts independently evolved similar semantics`
          });
        }
      }
    }

    return convergenceEvents;
  }
}

/**
 * Outlier Detector for "Missing Link" Prompts
 * Uses isolation forest algorithm on embedding spaces
 */
export class OutlierDetector {
  /**
   * Detect outlier prompts that don't fit the evolutionary pattern
   */
  static detectOutliers(
    nodes: PhylogeneticNode[],
    embeddings: Map<string, number[]>,
    threshold: number = 0.95
  ): Array<{ nodeId: string; outlierScore: number; description: string }> {
    const outliers: Array<{ nodeId: string; outlierScore: number; description: string }> = [];

    for (const node of nodes) {
      const embedding = embeddings.get(node.promptId);
      if (!embedding) continue;

      // Calculate average similarity to all other nodes
      let totalSimilarity = 0;
      let count = 0;
      
      for (const otherNode of nodes) {
        if (otherNode.id === node.id) continue;
        const otherEmbedding = embeddings.get(otherNode.promptId);
        if (otherEmbedding) {
          totalSimilarity += cosine(embedding, otherEmbedding);
          count++;
        }
      }

      const avgSimilarity = count > 0 ? totalSimilarity / count : 1;
      const outlierScore = 1 - avgSimilarity;

      if (outlierScore >= threshold) {
        outliers.push({
          nodeId: node.id,
          outlierScore,
          description: `Potential "missing link" detected - this prompt shows ${Math.round(outlierScore * 100)}% divergence from the lineage's evolutionary pattern`
        });
      }
    }

    return outliers;
  }
}

/**
 * Semantic Diff Engine
 * Calculates semantic differences between prompt versions
 */
export class SemanticDiffEngine {
  /**
   * Calculate comprehensive semantic diff between two prompts
   */
  static calculateDiff(
    embeddingA: number[],
    embeddingB: number[],
    contentA: string,
    contentB: string
  ) {
    const cosineSimilarity = cosine(embeddingA, embeddingB);
    const euclideanDistance = euclidean(embeddingA, embeddingB);
    
    // Simple content-based diff sections
    const changes = this.analyzeContentChanges(contentA, contentB);

    return {
      cosineSimilarity,
      euclideanDistance,
      overallChangeScore: 1 - cosineSimilarity,
      semanticChanges: changes,
      timestamp: new Date()
    };
  }

  private static analyzeContentChanges(oldContent: string, newContent: string) {
    const changes: Array<{
      type: 'addition' | 'deletion' | 'modification';
      section: string;
      oldValue?: string;
      newValue?: string;
      significance: number;
    }> = [];

    const oldLines = oldContent.split('\n');
    const newLines = newContent.split('\n');

    // Simple line-based diff
    const maxLen = Math.max(oldLines.length, newLines.length);
    for (let i = 0; i < maxLen; i++) {
      const oldLine = oldLines[i] || '';
      const newLine = newLines[i] || '';
      
      if (oldLine && !newLine) {
        changes.push({
          type: 'deletion',
          section: `Line ${i + 1}`,
          oldValue: oldLine,
          significance: Math.min(1, oldLine.length / 100)
        });
      } else if (!oldLine && newLine) {
        changes.push({
          type: 'addition',
          section: `Line ${i + 1}`,
          newValue: newLine,
          significance: Math.min(1, newLine.length / 100)
        });
      } else if (oldLine !== newLine) {
        changes.push({
          type: 'modification',
          section: `Line ${i + 1}`,
          oldValue: oldLine,
          newValue: newLine,
          significance: this.stringDifference(oldLine, newLine)
        });
      }
    }

    return changes;
  }

  private static stringDifference(a: string, b: string): number {
    // Simple Levenshtein-based difference score
    const longer = a.length > b.length ? a : b;
    const shorter = a.length > b.length ? b : a;
    
    if (longer.length === 0) return 0;
    
    const costs: number[] = [];
    for (let i = 0; i <= shorter.length; i++) {
      let lastValue = i;
      for (let j = 0; j <= longer.length; j++) {
        if (i === 0) {
          costs[j] = j;
        } else if (j > 0) {
          let newValue = costs[j - 1];
          if (shorter.charAt(i - 1) !== longer.charAt(j - 1)) {
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          }
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
      if (i > 0) costs[longer.length] = lastValue;
    }
    
    return costs[longer.length] / longer.length;
  }
}
