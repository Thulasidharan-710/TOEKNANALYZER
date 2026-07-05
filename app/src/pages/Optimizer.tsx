import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { countTokens } from '@/lib/tokenizer';
import { analyzePrompt } from '@/lib/optimizer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import {
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Zap,
  TrendingDown,
  Clock,
} from 'lucide-react';
import type { OptimizationResult } from '@/types';

export default function OptimizerPage() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const optimize = () => {
    if (!prompt.trim()) return;
    setIsOptimizing(true);
    
    // Simulate processing delay for UX
    setTimeout(() => {
      setResult(analyzePrompt(prompt));
      setIsOptimizing(false);
    }, 600);
  };

  const copyOptimized = () => {
    if (!result?.optimizedPrompt) return;
    navigator.clipboard.writeText(result.optimizedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-primary" />
          Prompt Optimizer
        </h1>
        <p className="text-muted-foreground">
          Analyze and optimize your prompts to reduce token usage and costs
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Original Prompt */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              <span>Original Prompt</span>
              <Badge variant="secondary" className="text-xs">
                {countTokens(prompt).toLocaleString()} tokens
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Paste your prompt here for optimization..."
              className="min-h-[300px] resize-none"
            />
            <Button
              onClick={optimize}
              disabled={!prompt.trim() || isOptimizing}
              className="w-full gap-2"
              size="lg"
            >
              {isOptimizing ? (
                <>
                  <Sparkles className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Optimize Prompt
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div>
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {/* Score Card */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Optimization Score</h3>
                      <div className={`text-3xl font-bold ${getScoreColor(result.score)}`}>
                        {result.score}/100
                      </div>
                    </div>
                    <Progress
                      value={result.score}
                      className="h-2.5"
                    />
                    <div className="mt-2 text-xs text-muted-foreground text-center">
                      {result.score >= 80
                        ? 'Great prompt! Minor improvements possible.'
                        : result.score >= 60
                        ? 'Good prompt with room for optimization.'
                        : 'Significant optimizations recommended.'}
                    </div>
                  </CardContent>
                </Card>

                {/* Savings */}
                <div className="grid grid-cols-3 gap-3">
                  <Card>
                    <CardContent className="p-4 text-center space-y-2">
                      <TrendingDown className="h-5 w-5 mx-auto text-green-500" />
                      <div className="text-xl font-bold text-green-600 dark:text-green-400">
                        {result.token_reduction.toFixed(1)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Token Reduction</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center space-y-2">
                      <Zap className="h-5 w-5 mx-auto text-blue-500" />
                      <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        {result.cost_savings.toFixed(1)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Cost Savings</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center space-y-2">
                      <Clock className="h-5 w-5 mx-auto text-purple-500" />
                      <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                        {result.latency_savings.toFixed(1)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Latency Savings</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Optimized Prompt */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-medium flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4" />
                        Optimized Prompt
                      </span>
                      <Button variant="ghost" size="sm" onClick={copyOptimized} className="gap-1">
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied ? 'Copied!' : 'Copy'}
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-4 rounded-lg bg-muted/50 text-sm max-h-48 overflow-y-auto">
                      {result.optimizedPrompt || prompt}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Original: {countTokens(prompt)} tokens</span>
                      <ArrowRight className="h-3 w-3" />
                      <span>Optimized: {countTokens(result.optimizedPrompt || prompt)} tokens</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Issues */}
                {result.issues.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base font-medium">
                        Issues Found ({result.issues.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {result.issues.map((issue, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-lg bg-muted/30 text-sm space-y-1"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-block w-2 h-2 rounded-full ${
                                  issue.severity === 'high'
                                    ? 'bg-red-500'
                                    : issue.severity === 'medium'
                                    ? 'bg-yellow-500'
                                    : 'bg-blue-500'
                                }`}
                              />
                              <span className="font-medium capitalize">
                                {issue.type.replace(/_/g, ' ')}
                              </span>
                              <Badge
                                variant="secondary"
                                className={`text-xs ml-auto ${
                                  issue.severity === 'high'
                                    ? 'text-red-600 bg-red-100 dark:bg-red-900/20'
                                    : issue.severity === 'medium'
                                    ? 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20'
                                    : 'text-blue-600 bg-blue-100 dark:bg-blue-900/20'
                                }`}
                              >
                                {issue.severity}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground pl-4">{issue.description}</p>
                            <p className="text-xs text-primary pl-4">{issue.suggestion}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="h-full min-h-[400px] flex items-center justify-center border-dashed">
                  <div className="text-center text-muted-foreground space-y-3">
                    <Sparkles className="h-12 w-12 mx-auto opacity-30" />
                    <p>Enter a prompt and click Optimize to see results</p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
