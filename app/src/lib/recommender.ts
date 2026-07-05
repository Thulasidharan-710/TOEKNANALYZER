import type { Recommendations } from '@/types';

interface PromptCharacteristics {
  length: 'short' | 'medium' | 'long';
  complexity: 'simple' | 'moderate' | 'complex';
  hasCode: boolean;
  isCreative: boolean;
  isAnalytical: boolean;
  reasoningDepth: 'shallow' | 'moderate' | 'deep';
}

function analyzePromptCharacteristics(prompt: string): PromptCharacteristics {
  const wordCount = prompt.split(/\s+/).length;
  const hasCode = /```|[{}();]|function\s+\w+|class\s+\w+|import\s+|def\s+\w+/.test(prompt);
  const isCreative = /write|create|generate|story|poem|essay|draft|compose/i.test(prompt);
  const isAnalytical = /analyze|compare|evaluate|explain|why|how|what if|reasoning/i.test(prompt);
  
  // Check for complex reasoning indicators
  const reasoningIndicators = [
    /step by step/i, /chain of thought/i, /think through/i,
    /complex|complicated|sophisticated/i, /multiple|several/i,
    /evaluate|assess|judge/i, /compare and contrast/i,
    /advantages? and disadvantages?/i, /pros? and cons?/i,
  ];
  const reasoningDepth = reasoningIndicators.some(r => r.test(prompt)) 
    ? 'deep' 
    : isAnalytical ? 'moderate' : 'shallow';
  
  return {
    length: wordCount < 50 ? 'short' : wordCount < 300 ? 'medium' : 'long',
    complexity: reasoningDepth === 'deep' || hasCode ? 'complex' : isAnalytical ? 'moderate' : 'simple',
    hasCode,
    isCreative,
    isAnalytical,
    reasoningDepth,
  };
}

export function recommendModels(prompt: string): Recommendations {
  const chars = analyzePromptCharacteristics(prompt);
  
  // Best Performance: Prioritize capability for complex tasks
  let bestPerformance = {
    model: 'GPT-5',
    provider: 'OpenAI',
    reason: 'Best overall performance for general tasks',
    estimatedCost: 0,
  };
  
  if (chars.reasoningDepth === 'deep' || chars.hasCode) {
    bestPerformance = {
      model: 'Claude Opus 5',
      provider: 'Anthropic',
      reason: 'Superior reasoning and code analysis capabilities',
      estimatedCost: 0,
    };
  } else if (chars.isCreative) {
    bestPerformance = {
      model: 'GPT-5',
      provider: 'OpenAI',
      reason: 'Excellent creative writing and generation capabilities',
      estimatedCost: 0,
    };
  }
  
  // Best Budget: Most cost-effective
  let bestBudget = {
    model: 'Gemini 2.5 Flash Lite',
    provider: 'Google',
    reason: 'Most cost-effective option for your task',
    estimatedCost: 0,
  };
  
  if (chars.complexity === 'complex') {
    bestBudget = {
      model: 'Gemini 2.5 Flash',
      provider: 'Google',
      reason: 'Good balance of capability and cost for complex tasks',
      estimatedCost: 0,
    };
  } else if (chars.length === 'long') {
    bestBudget = {
      model: 'Gemini 2.5 Flash',
      provider: 'Google',
      reason: 'Cost-efficient with large context window for long inputs',
      estimatedCost: 0,
    };
  }
  
  // Best Speed: Fastest response time
  let bestSpeed = {
    model: 'GPT-5 Nano',
    provider: 'OpenAI',
    reason: 'Fastest model for quick responses',
    estimatedCost: 0,
  };
  
  if (chars.complexity === 'simple') {
    bestSpeed = {
      model: 'GPT-5 Nano',
      provider: 'OpenAI',
      reason: 'Optimized for speed on simple tasks',
      estimatedCost: 0,
    };
  } else if (chars.length === 'long') {
    bestSpeed = {
      model: 'Gemini 2.5 Flash Lite',
      provider: 'Google',
      reason: 'Fast processing with million-token context window',
      estimatedCost: 0,
    };
  }
  
  return {
    best_performance: bestPerformance,
    best_budget: bestBudget,
    best_speed: bestSpeed,
  };
}
