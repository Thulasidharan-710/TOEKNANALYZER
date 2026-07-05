import { getModelConfig, modelsData } from '@/data/models';
import type { ModelConfig } from '@/types';

export function calculateCost(inputTokens: number, outputTokens: number, modelId: string) {
  const config = getModelConfig(modelId);
  
  if (!config) {
    return {
      input_cost: 0,
      output_cost: 0,
      total_cost: 0,
      input_price_per_million: 0,
      output_price_per_million: 0,
    };
  }
  
  const inputCost = (inputTokens / 1_000_000) * config.model.input_price;
  const outputCost = (outputTokens / 1_000_000) * config.model.output_price;
  
  return {
    input_cost: inputCost,
    output_cost: outputCost,
    total_cost: inputCost + outputCost,
    input_price_per_million: config.model.input_price,
    output_price_per_million: config.model.output_price,
  };
}

interface CostComparison {
  modelId: string;
  provider: string;
  name: string;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  inputPrice: number;
  outputPrice: number;
}

export function calculateCostForAllModels(inputTokens: number, outputTokens: number): CostComparison[] {
  const results: CostComparison[] = [];
  
  Object.entries(modelsData).forEach(([providerKey, provider]) => {
    const prov = provider as { name: string; models: Record<string, ModelConfig> };
    Object.entries(prov.models).forEach(([modelKey, model]) => {
      const inputCost = (inputTokens / 1_000_000) * model.input_price;
      const outputCost = (outputTokens / 1_000_000) * model.output_price;
      
      results.push({
        modelId: `${providerKey}:${modelKey}`,
        provider: prov.name,
        name: model.name,
        inputCost,
        outputCost,
        totalCost: inputCost + outputCost,
        inputPrice: model.input_price,
        outputPrice: model.output_price,
      });
    });
  });
  
  return results.sort((a, b) => a.totalCost - b.totalCost);
}

export function formatCost(cost: number): string {
  if (cost === 0) return '$0.0000';
  if (cost < 0.0001) return '$<0.0001';
  if (cost < 0.01) return `$${cost.toFixed(4)}`;
  if (cost < 1) return `$${cost.toFixed(4)}`;
  return `$${cost.toFixed(2)}`;
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}
