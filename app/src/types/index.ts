export interface ModelConfig {
  name: string;
  input_price: number;
  output_price: number;
  context_window: number;
  description: string;
  strengths: string[];
}

export interface ProviderData {
  name: string;
  color: string;
  models: Record<string, ModelConfig>;
}

export interface ModelsData {
  openai: ProviderData;
  anthropic: ProviderData;
  google: ProviderData;
  meta: ProviderData;
  mistral: ProviderData;
  ibm: ProviderData;
}

export interface TokenAnalysis {
  input: number;
  output: number;
  total: number;
  characters: number;
  words: number;
  sentences: number;
}

export interface CostBreakdown {
  input_cost: number;
  output_cost: number;
  total_cost: number;
  input_price_per_million: number;
  output_price_per_million: number;
}

export interface ContextAnalysis {
  model_limit: number;
  current_usage: number;
  remaining_tokens: number;
  usage_percentage: number;
  status: 'safe' | 'warning' | 'critical';
}

export interface OptimizationIssue {
  type: string;
  description: string;
  suggestion: string;
  severity: 'high' | 'medium' | 'low';
}

export interface OptimizationResult {
  score: number;
  token_reduction: number;
  cost_savings: number;
  latency_savings: number;
  optimizedPrompt: string;
  issues: OptimizationIssue[];
}

export interface ModelRecommendation {
  model: string;
  provider: string;
  reason: string;
  estimatedCost: number;
}

export interface Recommendations {
  best_performance: ModelRecommendation;
  best_budget: ModelRecommendation;
  best_speed: ModelRecommendation;
}

export interface AnalysisResult {
  tokens: TokenAnalysis;
  cost: CostBreakdown;
  context: ContextAnalysis;
  optimization: OptimizationResult;
  recommendations: Recommendations;
}

export interface DashboardMetrics {
  totalPrompts: number;
  totalTokens: number;
  totalSaved: number;
  avgOptimizationScore: number;
  avgTokenReduction: number;
}

export interface MonthlyData {
  month: string;
  tokens: number;
  cost: number;
  saved: number;
}

export interface ModelUsage {
  name: string;
  usage: number;
  cost: number;
}

export interface ApiEndpoint {
  method: string;
  path: string;
  description: string;
  request: string;
  response: string;
}
