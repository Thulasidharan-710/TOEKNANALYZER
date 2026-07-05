import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { modelsData, getModelConfig } from '@/data/models';
import { countTokens, analyzeText } from '@/lib/tokenizer';
import { calculateCost, formatCost } from '@/lib/cost-calculator';
import { analyzePrompt } from '@/lib/optimizer';
import { recommendModels } from '@/lib/recommender';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Zap,
  DollarSign,
  Shield,
  Cpu,
  Sparkles,
  Download,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  BarChart3,
  TrendingDown,
  Clock,
  FileText,
  Layers,
  Type,
  AlignLeft,
} from 'lucide-react';
import type { AnalysisResult } from '@/types';

const statusConfig = {
  safe: { color: 'text-green-500', bg: 'bg-green-500', label: 'Safe', icon: CheckCircle },
  warning: { color: 'text-yellow-500', bg: 'bg-yellow-500', label: 'Warning', icon: AlertTriangle },
  critical: { color: 'text-red-500', bg: 'bg-red-500', label: 'Critical', icon: XCircle },
};

export default function AnalyzerPage() {
  const [prompt, setPrompt] = useState('');
  const [outputText, setOutputText] = useState('');
  const [selectedModel, setSelectedModel] = useState('openai:gpt-5');
  const [monthlyRequests, setMonthlyRequests] = useState(1000);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const runAnalysis = useCallback(() => {
    if (!prompt.trim()) return;
    
    const inputTokens = countTokens(prompt);
    const outputTokens = outputText ? countTokens(outputText) : Math.round(inputTokens * 0.4);
    const totalTokens = inputTokens + outputTokens;
    
    const textAnalysis = analyzeText(prompt);
    const modelConfig = getModelConfig(selectedModel);
    
    // Cost calculation
    const cost = calculateCost(inputTokens, outputTokens, selectedModel);
    
    // Context analysis
    const contextLimit = modelConfig?.model.context_window || 128000;
    const usagePercentage = (totalTokens / contextLimit) * 100;
    
    // Optimization
    const optimization = analyzePrompt(prompt);
    
    // Recommendations
    const recommendations = recommendModels(prompt);
    
    setAnalysis({
      tokens: {
        input: inputTokens,
        output: outputTokens,
        total: totalTokens,
        characters: textAnalysis.characters,
        words: textAnalysis.words,
        sentences: textAnalysis.sentences,
      },
      cost: {
        ...cost,
        input_price_per_million: cost.input_price_per_million,
        output_price_per_million: cost.output_price_per_million,
      },
      context: {
        model_limit: contextLimit,
        current_usage: totalTokens,
        remaining_tokens: contextLimit - totalTokens,
        usage_percentage: usagePercentage,
        status: usagePercentage > 90 ? 'critical' : usagePercentage > 70 ? 'warning' : 'safe',
      },
      optimization,
      recommendations,
    });
  }, [prompt, outputText, selectedModel]);

  const exportJSON = () => {
    if (!analysis) return;
    const data = {
      tokens: analysis.tokens,
      cost: {
        input_cost: formatCost(analysis.cost.input_cost),
        output_cost: formatCost(analysis.cost.output_cost),
        total_cost: formatCost(analysis.cost.total_cost),
      },
      optimization: {
        score: analysis.optimization.score,
        token_reduction: `${analysis.optimization.token_reduction.toFixed(1)}%`,
        cost_savings: `${analysis.optimization.cost_savings.toFixed(1)}%`,
      },
      recommended_model: {
        name: analysis.recommendations.best_performance.model,
        reason: analysis.recommendations.best_performance.reason,
      },
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'token-analysis.json';
    a.click();
  };

  const modelConfig = getModelConfig(selectedModel);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Zap className="h-8 w-8 text-primary" />
          Token Analyzer
        </h1>
        <p className="text-muted-foreground">
          Analyze tokens, calculate costs, and get model recommendations in real-time
        </p>
      </div>

      {/* Input Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Prompt Input */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Input Prompt
              </span>
              <Badge variant="secondary" className="text-xs">
                {prompt.length.toLocaleString()} chars
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt here..."
              className="min-h-[180px] resize-none"
            />
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Layers className="h-4 w-4" />
                  Expected Output (optional)
                </label>
                <Badge variant="secondary" className="text-xs">
                  {outputText.length.toLocaleString()} chars
                </Badge>
              </div>
              <Textarea
                value={outputText}
                onChange={(e) => setOutputText(e.target.value)}
                placeholder="Paste expected output for accurate cost calculation..."
                className="min-h-[100px] resize-none"
              />
            </div>
          </CardContent>
        </Card>

        {/* Configuration */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              Model Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Model Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Model</label>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a model" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(modelsData).map(([providerKey, provider]) => (
                    <SelectGroup key={providerKey}>
                      <SelectLabel>{provider.name}</SelectLabel>
                      {Object.entries(provider.models).map(([modelKey, model]) => {
                        const m = model as { name: string; input_price: number; output_price: number };
                        return (
                          <SelectItem key={modelKey} value={`${providerKey}:${modelKey}`}>
                            {m.name} — ${m.input_price}/M in, ${m.output_price}/M out
                          </SelectItem>
                        );
                      })}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Model Info */}
            {modelConfig && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div
                  className="h-3 w-3 rounded-full shrink-0"
                  style={{ backgroundColor: modelsData[modelConfig.providerKey as keyof typeof modelsData]?.color || '#666' }}
                />
                <div className="text-sm">
                  <span className="font-medium">{modelConfig.model.name}</span>
                  <span className="text-muted-foreground ml-2">
                    {modelConfig.model.context_window.toLocaleString()} context window
                  </span>
                </div>
              </div>
            )}

            {/* Monthly Requests */}
            <div className="space-y-3">
              <label className="text-sm font-medium">
                Monthly Requests: {monthlyRequests.toLocaleString()}
              </label>
              <Slider
                value={[monthlyRequests]}
                onValueChange={(value) => setMonthlyRequests(value[0])}
                min={1}
                max={1000000}
                step={1000}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>500K</span>
                <span>1M</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/50 space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {countTokens(prompt).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">Input Tokens</div>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 space-y-1">
                <div className="text-2xl font-bold">
                  {outputText ? countTokens(outputText).toLocaleString() : Math.round(countTokens(prompt) * 0.4).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">Output Tokens</div>
              </div>
            </div>

            {/* Analyze Button */}
            <Button
              onClick={runAnalysis}
              disabled={!prompt.trim()}
              className="w-full gap-2"
              size="lg"
            >
              <Zap className="h-4 w-4" />
              Run Full Analysis
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <AnimatePresence>
        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 md:w-auto md:inline-grid">
                <TabsTrigger value="overview" className="gap-1">
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="cost" className="gap-1">
                  <DollarSign className="h-4 w-4" />
                  <span className="hidden sm:inline">Cost</span>
                </TabsTrigger>
                <TabsTrigger value="optimization" className="gap-1">
                  <Sparkles className="h-4 w-4" />
                  <span className="hidden sm:inline">Optimization</span>
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="gap-1">
                  <Cpu className="h-4 w-4" />
                  <span className="hidden sm:inline">Models</span>
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                {/* Token Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <MetricCard
                    title="Input Tokens"
                    value={analysis.tokens.input.toLocaleString()}
                    icon={Zap}
                    color="text-yellow-500"
                  />
                  <MetricCard
                    title="Output Tokens"
                    value={analysis.tokens.output.toLocaleString()}
                    icon={Zap}
                    color="text-blue-500"
                  />
                  <MetricCard
                    title="Total Tokens"
                    value={analysis.tokens.total.toLocaleString()}
                    icon={BarChart3}
                    color="text-purple-500"
                  />
                  <MetricCard
                    title="Characters"
                    value={analysis.tokens.characters.toLocaleString()}
                    icon={Type}
                    color="text-green-500"
                  />
                  <MetricCard
                    title="Words"
                    value={analysis.tokens.words.toLocaleString()}
                    icon={AlignLeft}
                    color="text-orange-500"
                  />
                  <MetricCard
                    title="Sentences"
                    value={analysis.tokens.sentences.toLocaleString()}
                    icon={FileText}
                    color="text-pink-500"
                  />
                </div>

                {/* Context Window */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-medium flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Context Window Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span>
                        {analysis.tokens.total.toLocaleString()} / {analysis.context.model_limit.toLocaleString()} tokens
                      </span>
                      <span className={statusConfig[analysis.context.status].color + ' font-medium'}>
                        {analysis.context.usage_percentage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress
                      value={Math.min(analysis.context.usage_percentage, 100)}
                      className="h-3"
                    />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Remaining: {analysis.context.remaining_tokens.toLocaleString()} tokens
                      </span>
                      <StatusBadge status={analysis.context.status} />
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Cost Summary */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-medium flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Cost Summary
                      </span>
                      <Button variant="ghost" size="sm" onClick={exportJSON} className="gap-1">
                        <Download className="h-3 w-3" />
                        Export JSON
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Per Request</div>
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                          {formatCost(analysis.cost.total_cost)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          In: {formatCost(analysis.cost.input_cost)} / Out: {formatCost(analysis.cost.output_cost)}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">
                          Monthly ({monthlyRequests.toLocaleString()} req)
                        </div>
                        <div className="text-3xl font-bold">
                          {formatCost(analysis.cost.total_cost * monthlyRequests)}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Price per 1M tokens</div>
                        <div className="text-sm font-medium">
                          Input: ${analysis.cost.input_price_per_million}
                        </div>
                        <div className="text-sm font-medium">
                          Output: ${analysis.cost.output_price_per_million}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Cost Tab */}
              <TabsContent value="cost" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Detailed Cost Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                        <div className="text-sm text-muted-foreground">Input Cost</div>
                        <div className="text-2xl font-bold">
                          {formatCost(analysis.cost.input_cost)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {analysis.tokens.input.toLocaleString()} tokens @ ${analysis.cost.input_price_per_million}/M
                        </div>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                        <div className="text-sm text-muted-foreground">Output Cost</div>
                        <div className="text-2xl font-bold">
                          {formatCost(analysis.cost.output_cost)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {analysis.tokens.output.toLocaleString()} tokens @ ${analysis.cost.output_price_per_million}/M
                        </div>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/5 space-y-2">
                        <div className="text-sm text-muted-foreground">Total Cost</div>
                        <div className="text-2xl font-bold text-primary">
                          {formatCost(analysis.cost.total_cost)}
                        </div>
                        <div className="text-xs text-muted-foreground">Per request</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium">Monthly Projection</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                          { requests: 1000, label: '1K requests' },
                          { requests: 10000, label: '10K requests' },
                          { requests: 100000, label: '100K requests' },
                        ].map(({ requests, label }) => (
                          <div key={requests} className="p-4 rounded-lg border space-y-1">
                            <div className="text-sm text-muted-foreground">{label}</div>
                            <div className="text-xl font-bold">
                              {formatCost(analysis.cost.total_cost * requests)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Optimization Tab */}
              <TabsContent value="optimization" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      Prompt Optimization Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                      {/* Score Circle */}
                      <div className="relative w-28 h-28 shrink-0">
                        <svg className="w-28 h-28 -rotate-90">
                          <circle
                            cx="56"
                            cy="56"
                            r="48"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="10"
                            className="text-muted/20"
                          />
                          <circle
                            cx="56"
                            cy="56"
                            r="48"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="10"
                            strokeDasharray={`${2 * Math.PI * 48}`}
                            strokeDashoffset={`${2 * Math.PI * 48 * (1 - analysis.optimization.score / 100)}`}
                            className={
                              analysis.optimization.score >= 80
                                ? 'text-green-500'
                                : analysis.optimization.score >= 60
                                ? 'text-yellow-500'
                                : 'text-red-500'
                            }
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-3xl font-bold">{analysis.optimization.score}</span>
                        </div>
                      </div>
                      
                      {/* Savings Grid */}
                      <div className="grid grid-cols-3 gap-4 flex-1">
                        <div className="text-center space-y-1">
                          <TrendingDown className="h-5 w-5 mx-auto text-green-500" />
                          <div className="text-xl font-bold text-green-600 dark:text-green-400">
                            {analysis.optimization.token_reduction.toFixed(1)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Token Reduction</div>
                        </div>
                        <div className="text-center space-y-1">
                          <DollarSign className="h-5 w-5 mx-auto text-blue-500" />
                          <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                            {analysis.optimization.cost_savings.toFixed(1)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Cost Savings</div>
                        </div>
                        <div className="text-center space-y-1">
                          <Clock className="h-5 w-5 mx-auto text-purple-500" />
                          <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                            {analysis.optimization.latency_savings.toFixed(1)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Latency Savings</div>
                        </div>
                      </div>
                    </div>

                    {/* Optimized Prompt */}
                    {analysis.optimization.optimizedPrompt && analysis.optimization.token_reduction > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium flex items-center gap-2">
                          <Sparkles className="h-4 w-4" />
                          Optimized Prompt
                        </h4>
                        <div className="p-4 rounded-lg bg-muted/50 text-sm max-h-48 overflow-y-auto">
                          {analysis.optimization.optimizedPrompt}
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Original: {countTokens(prompt)} tokens</span>
                          <ArrowRight className="h-3 w-3" />
                          <span>Optimized: {countTokens(analysis.optimization.optimizedPrompt)} tokens</span>
                        </div>
                      </div>
                    )}

                    {/* Issues List */}
                    {analysis.optimization.issues.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-medium">
                          Issues Found ({analysis.optimization.issues.length})
                        </h4>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {analysis.optimization.issues.slice(0, 8).map((issue, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                            >
                              <AlertTriangle
                                className={`h-4 w-4 mt-0.5 shrink-0 ${
                                  issue.severity === 'high'
                                    ? 'text-red-500'
                                    : issue.severity === 'medium'
                                    ? 'text-yellow-500'
                                    : 'text-blue-500'
                                }`}
                              />
                              <div className="space-y-1">
                                <div className="text-sm font-medium">{issue.description}</div>
                                <div className="text-xs text-muted-foreground">{issue.suggestion}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Recommendations Tab */}
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium flex items-center gap-2">
                      <Cpu className="h-4 w-4" />
                      Model Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <RecommendationCard
                        title="Best Performance"
                        model={analysis.recommendations.best_performance}
                        borderColor="border-purple-500/30"
                        bgColor="bg-purple-500/5"
                      />
                      <RecommendationCard
                        title="Best Budget"
                        model={analysis.recommendations.best_budget}
                        borderColor="border-green-500/30"
                        bgColor="bg-green-500/5"
                      />
                      <RecommendationCard
                        title="Best Speed"
                        model={analysis.recommendations.best_speed}
                        borderColor="border-blue-500/30"
                        bgColor="bg-blue-500/5"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color }: { title: string; value: string; icon: any; color: string }) {
  return (
    <Card>
      <CardContent className="p-4 space-y-2">
        <div className={`inline-flex p-2 rounded-lg ${color.replace('text-', 'bg-').replace('500', '500/10')}`}>
          <Icon className={`h-4 w-4 ${color}`} />
        </div>
        <div className="text-xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">{title}</div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: 'safe' | 'warning' | 'critical' }) {
  const config = statusConfig[status];
  const Icon = config.icon;
  return (
    <span className={`flex items-center gap-1.5 text-sm font-medium ${config.color}`}>
      <Icon className="h-4 w-4" />
      {config.label}
    </span>
  );
}

function RecommendationCard({
  title,
  model,
  borderColor,
  bgColor,
}: {
  title: string;
  model: { model: string; provider: string; reason: string };
  borderColor: string;
  bgColor: string;
}) {
  return (
    <div className={`rounded-xl border ${borderColor} ${bgColor} p-5 space-y-3`}>
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      <div className="text-lg font-semibold">{model.model}</div>
      <Badge variant="secondary" className="text-xs">
        {model.provider}
      </Badge>
      <p className="text-sm text-muted-foreground leading-relaxed">{model.reason}</p>
    </div>
  );
}
