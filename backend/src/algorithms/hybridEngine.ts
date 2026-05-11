/**
 * Prompt Cross-Breeding Engine
 * Semantic recombination and mutation operators for prompt evolution
 */

import { cosine } from 'ml-distance';

export interface HybridizationParams {
  mutationRate: number;
  crossoverPoints: number;
  temperature: number;
  preserveStructure: boolean;
}

export interface PromptHybridResult {
  content: string;
  recombinationPoints: number[];
  mutationRate: number;
  predictedFitness: number;
  generationMethod: 'crossover' | 'mutation' | 'recombination';
}

/**
 * Cross-breeding engine for generating prompt hybrids
 * Implements genetic algorithm operators for prompt evolution
 */
export class PromptCrossBreedingEngine {
  private static readonly DEFAULT_PARAMS: HybridizationParams = {
    mutationRate: 0.1,
    crossoverPoints: 2,
    temperature: 0.7,
    preserveStructure: true
  };

  /**
   * Generate hybrid prompt from two parent prompts
   */
  static crossBreed(
    parentA: string,
    parentB: string,
    embeddingA: number[],
    embeddingB: number[],
    params: Partial<HybridizationParams> = {}
  ): PromptHybridResult {
    const fullParams = { ...this.DEFAULT_PARAMS, ...params };
    
    // Split prompts into semantic sections
    const sectionsA = this.splitIntoSections(parentA);
    const sectionsB = this.splitIntoSections(parentB);
    
    // Calculate semantic compatibility
    const compatibility = cosine(embeddingA, embeddingB);
    
    // Perform crossover
    const { content, recombinationPoints } = this.semanticCrossover(
      sectionsA,
      sectionsB,
      compatibility,
      fullParams
    );
    
    // Apply mutations
    const mutatedContent = this.applyMutations(content, fullParams);
    
    // Predict fitness
    const predictedFitness = this.predictFitness(
      mutatedContent,
      compatibility,
      fullParams.mutationRate
    );

    return {
      content: mutatedContent,
      recombinationPoints,
      mutationRate: fullParams.mutationRate,
      predictedFitness,
      generationMethod: 'crossover'
    };
  }

  /**
   * Generate mutated variant of a single prompt
   */
  static mutate(
    parent: string,
    params: Partial<HybridizationParams> = {}
  ): PromptHybridResult {
    const fullParams = { ...this.DEFAULT_PARAMS, ...params, mutationRate: params.mutationRate || 0.2 };
    
    const mutatedContent = this.applyMutations(parent, fullParams);
    
    return {
      content: mutatedContent,
      recombinationPoints: [],
      mutationRate: fullParams.mutationRate,
      predictedFitness: 0.6 + Math.random() * 0.3,
      generationMethod: 'mutation'
    };
  }

  /**
   * Split prompt into logical sections based on structure
   */
  private static splitIntoSections(content: string): Array<{
    id: string;
    type: 'instruction' | 'context' | 'constraint' | 'example' | 'output';
    text: string;
    importance: number;
  }> {
    const lines = content.split('\n');
    const sections: Array<{
      id: string;
      type: 'instruction' | 'context' | 'constraint' | 'example' | 'output';
      text: string;
      importance: number;
    }> = [];

    let currentSection: string[] = [];
    let currentType: any = 'instruction';

    for (const line of lines) {
      const lowerLine = line.toLowerCase().trim();
      
      // Detect section boundaries
      if (this.isSectionHeader(lowerLine, ['context', 'background', 'given'])) {
        if (currentSection.length) {
          sections.push(this.createSection(currentSection, currentType));
          currentSection = [];
        }
        currentType = 'context';
      } else if (this.isSectionHeader(lowerLine, ['constraint', 'rules', 'must', 'requirements'])) {
        if (currentSection.length) {
          sections.push(this.createSection(currentSection, currentType));
          currentSection = [];
        }
        currentType = 'constraint';
      } else if (this.isSectionHeader(lowerLine, ['example', 'examples', 'sample'])) {
        if (currentSection.length) {
          sections.push(this.createSection(currentSection, currentType));
          currentSection = [];
        }
        currentType = 'example';
      } else if (this.isSectionHeader(lowerLine, ['output', 'format', 'response'])) {
        if (currentSection.length) {
          sections.push(this.createSection(currentSection, currentType));
          currentSection = [];
        }
        currentType = 'output';
      }

      currentSection.push(line);
    }

    if (currentSection.length) {
      sections.push(this.createSection(currentSection, currentType));
    }

    return sections;
  }

  private static isSectionHeader(line: string, keywords: string[]): boolean {
    return keywords.some(kw => 
      line.includes(kw) && (line.includes(':') || line.endsWith(':') || line.length < 30)
    );
  }

  private static createSection(lines: string[], type: any): any {
    const text = lines.join('\n').trim();
    return {
      id: `sec_${Math.random().toString(36).substr(2, 9)}`,
      type,
      text,
      importance: this.calculateSectionImportance(type, text)
    };
  }

  private static calculateSectionImportance(type: string, text: string): number {
    const importanceScores: Record<string, number> = {
      instruction: 0.9,
      constraint: 0.85,
      output: 0.8,
      context: 0.6,
      example: 0.5
    };
    
    const baseScore = importanceScores[type] || 0.5;
    const lengthBonus = Math.min(0.2, text.length / 1000);
    
    return Math.min(1, baseScore + lengthBonus);
  }

  /**
   * Perform semantic crossover between two prompt sections
   */
  private static semanticCrossover(
    sectionsA: any[],
    sectionsB: any[],
    compatibility: number,
    params: HybridizationParams
  ): { content: string; recombinationPoints: number[] } {
    const recombinationPoints: number[] = [];
    const mergedSections: string[] = [];
    
    // Align sections by type
    const sectionsByTypeA = this.groupSectionsByType(sectionsA);
    const sectionsByTypeB = this.groupSectionsByType(sectionsB);
    
    const allTypes = new Set([
      ...Object.keys(sectionsByTypeA),
      ...Object.keys(sectionsByTypeB)
    ]);

    let charCount = 0;

    for (const type of allTypes) {
      const typeSectionsA = sectionsByTypeA[type] || [];
      const typeSectionsB = sectionsByTypeB[type] || [];
      
      // For each type, interleave sections from both parents
      const maxLen = Math.max(typeSectionsA.length, typeSectionsB.length);
      
      for (let i = 0; i < maxLen; i++) {
        const sectionA = typeSectionsA[i];
        const sectionB = typeSectionsB[i];
        
        if (sectionA && sectionB) {
          // Choose based on importance and compatibility
          if (Math.random() < (sectionA.importance / (sectionA.importance + sectionB.importance)) * params.temperature) {
            mergedSections.push(sectionA.text);
          } else {
            mergedSections.push(sectionB.text);
            recombinationPoints.push(charCount);
          }
        } else if (sectionA) {
          mergedSections.push(sectionA.text);
        } else if (sectionB) {
          mergedSections.push(sectionB.text);
          recombinationPoints.push(charCount);
        }
        
        charCount = mergedSections.join('\n\n').length;
      }
    }

    return {
      content: mergedSections.join('\n\n'),
      recombinationPoints
    };
  }

  private static groupSectionsByType(sections: any[]): Record<string, any[]> {
    const groups: Record<string, any[]> = {};
    for (const section of sections) {
      if (!groups[section.type]) {
        groups[section.type] = [];
      }
      groups[section.type].push(section);
    }
    return groups;
  }

  /**
   * Apply semantic mutations to prompt content
   */
  private static applyMutations(content: string, params: HybridizationParams): string {
    if (Math.random() > params.mutationRate) return content;
    
    let result = content;
    const words = content.split(/\s+/);
    
    // Synonym replacement for common instruction words
    const synonymMap: Record<string, string[]> = {
      'you': ['assistant', 'AI', 'system'],
      'must': ['should', 'will', 'need to'],
      'always': ['consistently', 'invariably', 'without exception'],
      'never': ['do not', 'avoid', 'refrain from'],
      'answer': ['respond', 'reply', 'provide'],
      'think': ['reason', 'analyze', 'consider'],
      'step': ['phase', 'stage', 'process'],
      'clear': ['concise', 'direct', 'straightforward']
    };

    // Apply random synonym mutations
    const mutationCount = Math.ceil(words.length * params.mutationRate * 0.1);
    
    for (let i = 0; i < mutationCount; i++) {
      const wordIdx = Math.floor(Math.random() * words.length);
      const word = words[wordIdx].toLowerCase().replace(/[^a-z]/g, '');
      
      if (synonymMap[word] && Math.random() < 0.5) {
        const synonyms = synonymMap[word];
        const newWord = synonyms[Math.floor(Math.random() * synonyms.length)];
        words[wordIdx] = words[wordIdx].replace(new RegExp(word, 'i'), newWord);
      }
    }

    // Add/remove emphasis markers
    if (Math.random() < params.mutationRate * 0.3) {
      result = this.addEmphasisMarkers(result);
    }

    return words.join(' ');
  }

  private static addEmphasisMarkers(content: string): string {
    const importantPhrases = [
      'important', 'critical', 'essential', 'key', 'crucial',
      'remember', 'note that', 'keep in mind'
    ];
    
    for (const phrase of importantPhrases) {
      if (Math.random() < 0.3 && content.toLowerCase().includes(phrase)) {
        return content.replace(
          new RegExp(phrase, 'i'),
          `**${phrase}**`
        );
      }
    }
    
    return content;
  }

  /**
   * Predict fitness of a hybrid prompt
   */
  private static predictFitness(
    content: string,
    parentCompatibility: number,
    mutationRate: number
  ): number {
    // Base score from parent compatibility
    let score = 0.5 + parentCompatibility * 0.3;
    
    // Length optimization (penalize too short or too long)
    const length = content.length;
    if (length > 100 && length < 5000) {
      score += 0.1;
    } else if (length > 5000) {
      score -= 0.1;
    }
    
    // Structure bonus - check for section headers
    const hasSections = /^(Context|Constraints|Examples|Output|Instructions):/im.test(content);
    if (hasSections) score += 0.05;
    
    // Mutation rate optimization (moderate mutation is best)
    if (mutationRate > 0.05 && mutationRate < 0.3) {
      score += 0.05;
    } else if (mutationRate > 0.5) {
      score -= 0.1;
    }
    
    // Clamp to [0, 1]
    return Math.max(0, Math.min(1, score));
  }

  /**
   * Fitness simulation - run multiple cross-breeding iterations
   */
  static simulateEvolution(
    initialPrompts: Array<{ content: string; embedding: number[] }>,
    generations: number = 5,
    populationSize: number = 10
  ): Array<{
    generation: number;
    population: PromptHybridResult[];
    averageFitness: number;
    bestFitness: number;
  }> {
    const evolutionHistory: any[] = [];
    let population = initialPrompts.map(p => ({
      content: p.content,
      recombinationPoints: [] as number[],
      mutationRate: 0,
      predictedFitness: 0.7,
      generationMethod: 'crossover' as const
    }));

    for (let gen = 0; gen < generations; gen++) {
      // Selection - keep top 50%
      population.sort((a, b) => b.predictedFitness - a.predictedFitness);
      population = population.slice(0, Math.ceil(populationSize / 2));

      // Crossover - breed new individuals
      const newIndividuals: PromptHybridResult[] = [];
      while (newIndividuals.length < populationSize - population.length) {
        const parentA = population[Math.floor(Math.random() * population.length)];
        const parentB = population[Math.floor(Math.random() * population.length)];
        
        if (parentA !== parentB) {
          const offspring = this.crossBreed(
            parentA.content,
            parentB.content,
            initialPrompts[0]?.embedding || [],
            initialPrompts[1]?.embedding || [],
            { mutationRate: 0.1 + gen * 0.02 }
          );
          newIndividuals.push(offspring);
        }
      }

      population = [...population, ...newIndividuals];

      // Record generation
      const fitnesses = population.map(p => p.predictedFitness);
      evolutionHistory.push({
        generation: gen + 1,
        population: [...population],
        averageFitness: fitnesses.reduce((a, b) => a + b, 0) / fitnesses.length,
        bestFitness: Math.max(...fitnesses)
      });
    }

    return evolutionHistory;
  }
}
