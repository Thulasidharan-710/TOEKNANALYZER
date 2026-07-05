import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Code,
  Copy,
  Check,
  Terminal,
  Zap,
  Sparkles,
  Cpu,
  DollarSign,
} from 'lucide-react';

// Icons are used in the endpoints array

const endpoints = [
  {
    id: 'analyze',
    method: 'POST',
    path: '/api/analyze',
    description: 'Analyze tokens and calculate costs for a given prompt',
    icon: Zap,
    request: `{
  "prompt": "Explain quantum computing in simple terms",
  "output": "Optional expected output text",
  "model": "openai:gpt-5"
}`,
    response: `{
  "tokens": {
    "input": 1250,
    "output": 500,
    "total": 1750,
    "characters": 5120,
    "words": 892,
    "sentences": 45
  },
  "cost": {
    "input_cost": 0.00156,
    "output_cost": 0.00500,
    "total_cost": 0.00656,
    "input_price_per_million": 1.25,
    "output_price_per_million": 10.00
  },
  "context": {
    "model_limit": 128000,
    "current_usage": 1750,
    "remaining_tokens": 126250,
    "usage_percentage": 1.37,
    "status": "safe"
  }
}`,
  },
  {
    id: 'optimize',
    method: 'POST',
    path: '/api/optimize',
    description: 'Optimize a prompt to reduce token usage and improve efficiency',
    icon: Sparkles,
    request: `{
  "prompt": "I would basically like you to please explain to me, in simple terms that I can understand, how quantum computing actually works."
}`,
    response: `{
  "score": 72,
  "optimized_prompt": "Explain how quantum computing works in simple terms.",
  "token_reduction": 45.2,
  "cost_savings": 42.8,
  "latency_savings": 38.5,
  "issues": [
    {
      "type": "filler_word",
      "description": "Filler word 'basically' appears 1 time(s)",
      "suggestion": "Remove 'basically' - it adds no meaningful information",
      "severity": "low"
    },
    {
      "type": "redundant_instruction",
      "description": "Indirect instructions detected",
      "suggestion": "Use direct, clear instructions instead",
      "severity": "low"
    }
  ]
}`,
  },
  {
    id: 'recommend-model',
    method: 'POST',
    path: '/api/recommend-model',
    description: 'Get model recommendations based on prompt characteristics',
    icon: Cpu,
    request: `{
  "prompt": "Write a Python function to implement a red-black tree with insertion, deletion, and search operations. Include detailed comments explaining the balancing logic."
}`,
    response: `{
  "best_performance": {
    "model": "Claude Opus 5",
    "provider": "Anthropic",
    "reason": "Superior reasoning and code analysis capabilities",
    "estimatedCost": 0.0125
  },
  "best_budget": {
    "model": "Gemini 2.5 Flash",
    "provider": "Google",
    "reason": "Good balance of capability and cost for complex tasks",
    "estimatedCost": 0.0018
  },
  "best_speed": {
    "model": "GPT-5 Nano",
    "provider": "OpenAI",
    "reason": "Optimized for speed on coding tasks",
    "estimatedCost": 0.0008
  }
}`,
  },
  {
    id: 'calculate-cost',
    method: 'POST',
    path: '/api/calculate-cost',
    description: 'Calculate costs for multiple models simultaneously',
    icon: DollarSign,
    request: `{
  "input_tokens": 1000,
  "output_tokens": 500,
  "models": ["openai:gpt-5", "anthropic:claude-sonnet-5", "google:gemini-2.5-flash"]
}`,
    response: `{
  "comparisons": [
    {
      "model": "GPT-5",
      "provider": "OpenAI",
      "input_cost": 0.00125,
      "output_cost": 0.00500,
      "total_cost": 0.00625
    },
    {
      "model": "Claude Sonnet 5",
      "provider": "Anthropic",
      "input_cost": 0.00300,
      "output_cost": 0.00750,
      "total_cost": 0.01050
    },
    {
      "model": "Gemini 2.5 Flash",
      "provider": "Google",
      "input_cost": 0.00015,
      "output_cost": 0.00060,
      "total_cost": 0.00075
    }
  ]
}`,
  },
];

export default function ApiDocsPage() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  const copyCode = (code: string, endpoint: string) => {
    navigator.clipboard.writeText(code);
    setCopiedEndpoint(endpoint);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FileText className="h-8 w-8 text-primary" />
          API Documentation
        </h1>
        <p className="text-muted-foreground">
          REST API for programmatic access to all TokenAI features
        </p>
      </div>

      {/* Base URL & Auth */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Terminal className="h-4 w-4" />
              Base URL
            </CardTitle>
          </CardHeader>
          <CardContent>
            <code className="block rounded-lg bg-muted p-3 text-sm font-mono">
              https://api.tokenai.app/v1
            </code>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Code className="h-4 w-4" />
              Authentication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Include your API key in the Authorization header:
            </p>
            <code className="block rounded-lg bg-muted p-3 text-sm font-mono">
              Authorization: Bearer YOUR_API_KEY
            </code>
          </CardContent>
        </Card>
      </div>

      {/* Endpoints */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Endpoints</h2>
        
        {endpoints.map((endpoint, index) => {
          const Icon = endpoint.icon;
          return (
            <motion.div
              key={endpoint.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden">
                <CardHeader className="pb-3 bg-muted/30">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={endpoint.method === 'GET' ? 'default' : 'secondary'}
                      className={`text-xs font-mono ${
                        endpoint.method === 'POST'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-100'
                          : ''
                      }`}
                    >
                      {endpoint.method}
                    </Badge>
                    <code className="text-sm font-mono font-medium">{endpoint.path}</code>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {endpoint.description}
                  </p>
                </CardHeader>
                
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x">
                    {/* Request */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Request Body</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyCode(endpoint.request, endpoint.path + '-req')}
                          className="gap-1 h-7"
                        >
                          {copiedEndpoint === endpoint.path + '-req' ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {copiedEndpoint === endpoint.path + '-req' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                      <pre className="rounded-lg bg-muted p-3 text-xs overflow-x-auto">
                        <code>{endpoint.request}</code>
                      </pre>
                    </div>
                    
                    {/* Response */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Response</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyCode(endpoint.response, endpoint.path + '-res')}
                          className="gap-1 h-7"
                        >
                          {copiedEndpoint === endpoint.path + '-res' ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {copiedEndpoint === endpoint.path + '-res' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                      <pre className="rounded-lg bg-muted p-3 text-xs overflow-x-auto">
                        <code>{endpoint.response}</code>
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* SDK Example */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">JavaScript SDK Example</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <pre className="rounded-lg bg-muted p-4 text-xs overflow-x-auto">
            <code>{`// Initialize the client
const TokenAI = require('@tokenai/sdk');
const client = new TokenAI('YOUR_API_KEY');

// Analyze a prompt
const analysis = await client.analyze({
  prompt: 'Explain quantum computing',
  model: 'openai:gpt-5'
});

console.log(analysis.tokens.total);  // 1750
console.log(analysis.cost.total_cost); // 0.00656

// Optimize a prompt
const optimized = await client.optimize({
  prompt: 'I would basically like you to...'
});

console.log(optimized.score);           // 72
console.log(optimized.token_reduction); // 45.2%`}</code>
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
