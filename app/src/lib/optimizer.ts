import type { OptimizationResult, OptimizationIssue } from '@/types';

const FILLER_WORDS = [
  'basically', 'actually', 'literally', 'essentially', 'fundamentally',
  'practically', 'virtually', 'definitely', 'absolutely', 'certainly',
  'probably', 'possibly', 'maybe', 'perhaps', 'kind of', 'sort of',
  'you know', 'i mean', 'to be honest', 'to be frank', 'in my opinion',
  'i think', 'i believe', 'i feel', 'the thing is', 'at the end of the day',
  'when it comes to', 'in terms of', 'with regard to', 'due to the fact that',
  'in order to', 'for the purpose of', 'it is important to note',
  'it should be noted', 'as a matter of fact', 'in reality', 'in fact',
  'needless to say', 'it goes without saying', 'for all intents and purposes',
  'first and foremost', 'last but not least', 'each and every', 'any and all',
];

const REDUNDANT_PATTERNS = [
  { pattern: /\b(\w+)\s+\1\b/gi, description: 'Duplicate consecutive words' },
  { pattern: /\b(\w+(?:\s+\w+){1,3})\b.*\b\1\b/gi, description: 'Repeated phrases' },
];

function findFillerWords(text: string): OptimizationIssue[] {
  const issues: OptimizationIssue[] = [];
  const lowerText = text.toLowerCase();
  
  FILLER_WORDS.forEach(word => {
    const regex = new RegExp(`\\b${word.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) {
      issues.push({
        type: 'filler_word',
        description: `Filler word "${word}" appears ${matches.length} time(s)`,
        suggestion: `Remove "${word}" - it adds no meaningful information`,
        severity: 'low',
      });
    }
  });
  
  return issues;
}

function findRedundancy(text: string): OptimizationIssue[] {
  const issues: OptimizationIssue[] = [];
  
  REDUNDANT_PATTERNS.forEach(({ pattern, description }) => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(match => {
        issues.push({
          type: 'redundancy',
          description: `${description}: "${match.substring(0, 50)}"`,
          suggestion: 'Remove duplicate words or phrases',
          severity: 'medium',
        });
      });
    }
  });
  
  // Check for repeated sentences
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
  const seen = new Set<string>();
  sentences.forEach(sentence => {
    const normalized = sentence.toLowerCase().trim();
    if (seen.has(normalized)) {
      issues.push({
        type: 'duplicate_context',
        description: `Duplicate sentence: "${sentence.trim().substring(0, 60)}..."`,
        suggestion: 'Remove the duplicate sentence',
        severity: 'high',
      });
    }
    seen.add(normalized);
  });
  
  return issues;
}

function findLongSentences(text: string): OptimizationIssue[] {
  const issues: OptimizationIssue[] = [];
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  sentences.forEach(sentence => {
    const wordCount = sentence.trim().split(/\s+/).length;
    if (wordCount > 40) {
      issues.push({
        type: 'long_sentence',
        description: `Sentence with ${wordCount} words: "${sentence.trim().substring(0, 80)}..."`,
        suggestion: 'Break into shorter sentences of 15-25 words for better clarity',
        severity: wordCount > 60 ? 'high' : 'medium',
      });
    }
  });
  
  return issues;
}

function findRedundantInstructions(text: string): OptimizationIssue[] {
  const issues: OptimizationIssue[] = [];
  
  const instructionPatterns = [
    { pattern: /please\s+(?:make\s+sure|ensure|be\s+sure)/gi, description: 'Redundant politeness markers' },
    { pattern: /i\s+(?:want|need|would\s+like)\s+you\s+to/gi, description: 'Indirect instructions' },
    { pattern: /don['']t\s+forget\s+to/gi, description: 'Negative framing' },
    { pattern: /it\s+would\s+be\s+(?:great|nice|helpful)\s+if/gi, description: 'Hedged instructions' },
  ];
  
  instructionPatterns.forEach(({ pattern, description }) => {
    const matches = text.match(pattern);
    if (matches) {
      issues.push({
        type: 'redundant_instruction',
        description: `${description}: "${matches[0].substring(0, 50)}"`,
        suggestion: 'Use direct, clear instructions instead',
        severity: 'low',
      });
    }
  });
  
  return issues;
}

function generateOptimizedPrompt(original: string, _issues: OptimizationIssue[]): string {
  let optimized = original;
  
  // Remove filler words
  FILLER_WORDS.forEach(word => {
    const regex = new RegExp(`\\s*\\b${word.replace(/\s+/g, '\\s+')}\\b\\s*`, 'gi');
    optimized = optimized.replace(regex, ' ');
  });
  
  // Remove duplicate consecutive words
  optimized = optimized.replace(/\b(\w+)\s+\1\b/gi, '$1');
  
  // Clean up extra whitespace
  optimized = optimized.replace(/\s+/g, ' ').trim();
  
  // Fix spacing around punctuation
  optimized = optimized.replace(/\s+([.,!?;:])/g, '$1');
  
  return optimized;
}

export function analyzePrompt(prompt: string): OptimizationResult {
  if (!prompt || prompt.trim().length === 0) {
    return {
      score: 100,
      token_reduction: 0,
      cost_savings: 0,
      latency_savings: 0,
      optimizedPrompt: '',
      issues: [],
    };
  }
  
  const issues: OptimizationIssue[] = [
    ...findFillerWords(prompt),
    ...findRedundancy(prompt),
    ...findLongSentences(prompt),
    ...findRedundantInstructions(prompt),
  ];
  
  const optimizedPrompt = generateOptimizedPrompt(prompt, issues);
  
  // Calculate metrics
  const originalLength = prompt.length;
  const optimizedLength = optimizedPrompt.length;
  const tokenReduction = originalLength > 0 
    ? ((originalLength - optimizedLength) / originalLength) * 100 
    : 0;
  
  // Score based on issues
  let score = 100;
  issues.forEach(issue => {
    if (issue.severity === 'high') score -= 8;
    else if (issue.severity === 'medium') score -= 4;
    else score -= 2;
  });
  score = Math.max(0, Math.min(100, score));
  
  return {
    score: Math.round(score),
    token_reduction: Math.round(tokenReduction * 10) / 10,
    cost_savings: Math.round(tokenReduction * 0.9 * 10) / 10, // Slightly less than token reduction
    latency_savings: Math.round(tokenReduction * 0.7 * 10) / 10, // Latency savings proportional
    optimizedPrompt,
    issues,
  };
}
