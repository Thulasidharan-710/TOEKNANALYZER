import { useState } from 'react';
import { motion } from 'framer-motion';
import { modelsData, allModels } from '@/data/models';
import { countTokens } from '@/lib/tokenizer';
import { calculateCost, formatCost } from '@/lib/cost-calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Cpu,
  BarChart3,
  ArrowUpDown,
  Layers,
} from 'lucide-react';

type SortField = 'name' | 'inputPrice' | 'outputPrice' | 'contextWindow' | 'totalCost';
type SortDirection = 'asc' | 'desc';

export default function ModelsPage() {
  const [prompt, setPrompt] = useState('');
  const [sortField, setSortField] = useState<SortField>('totalCost');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [providerFilter, setProviderFilter] = useState<string>('all');

  const inputTokens = countTokens(prompt);
  const outputTokens = Math.round(inputTokens * 0.4);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredModels = allModels
    .filter((model) => providerFilter === 'all' || model.providerKey === providerFilter)
    .map((model) => {
      const cost = calculateCost(inputTokens, outputTokens, model.id);
      return {
        ...model,
        inputCost: cost.input_cost,
        outputCost: cost.output_cost,
        totalCost: cost.total_cost,
      };
    })
    .sort((a, b) => {
      const multiplier = sortDirection === 'asc' ? 1 : -1;
      switch (sortField) {
        case 'name':
          return multiplier * a.name.localeCompare(b.name);
        case 'inputPrice':
          return multiplier * (a.input_price - b.input_price);
        case 'outputPrice':
          return multiplier * (a.output_price - b.output_price);
        case 'contextWindow':
          return multiplier * (a.context_window - b.context_window);
        case 'totalCost':
          return multiplier * (a.totalCost - b.totalCost);
        default:
          return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Cpu className="h-8 w-8 text-primary" />
          Model Comparison
        </h1>
        <p className="text-muted-foreground">
          Compare costs, pricing, and capabilities across all supported AI models
        </p>
      </div>

      {/* Prompt Input */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Layers className="h-4 w-4" />
            Test Prompt (Optional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a prompt to see estimated costs for each model..."
            className="min-h-[80px] resize-none"
          />
          {prompt && (
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>~{inputTokens.toLocaleString()} input tokens</span>
              <span>~{outputTokens.toLocaleString()} output tokens</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Provider Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={providerFilter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setProviderFilter('all')}
        >
          All Providers
        </Button>
        {Object.entries(modelsData).map(([key, provider]) => (
          <Button
            key={key}
            variant={providerFilter === key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setProviderFilter(key)}
          >
            {provider.name}
          </Button>
        ))}
      </div>

      {/* Models Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Model Pricing Comparison
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Model</TableHead>
                  <TableHead>
                    <button
                      onClick={() => handleSort('inputPrice')}
                      className="flex items-center gap-1 hover:text-foreground"
                    >
                      Input / 1M
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </TableHead>
                  <TableHead>
                    <button
                      onClick={() => handleSort('outputPrice')}
                      className="flex items-center gap-1 hover:text-foreground"
                    >
                      Output / 1M
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </TableHead>
                  <TableHead>
                    <button
                      onClick={() => handleSort('contextWindow')}
                      className="flex items-center gap-1 hover:text-foreground"
                    >
                      Context
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </TableHead>
                  {prompt && (
                    <TableHead>
                      <button
                        onClick={() => handleSort('totalCost')}
                        className="flex items-center gap-1 hover:text-foreground"
                      >
                        Est. Cost
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                  )}
                  <TableHead>Strengths</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredModels.map((model, i) => (
                  <motion.tr
                    key={model.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b hover:bg-muted/50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className="h-3 w-3 rounded-full shrink-0"
                          style={{ backgroundColor: modelsData[model.providerKey as keyof typeof modelsData]?.color }}
                        />
                        <div>
                          <div className="font-medium">{model.name}</div>
                          <div className="text-xs text-muted-foreground">{model.provider}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">${model.input_price.toFixed(3)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">${model.output_price.toFixed(3)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{(model.context_window / 1000).toFixed(0)}K</span>
                    </TableCell>
                    {prompt && (
                      <TableCell>
                        <span className={`font-mono text-sm font-medium ${model.totalCost === Math.min(...filteredModels.map(m => m.totalCost)) ? 'text-green-600 dark:text-green-400' : ''}`}>
                          {formatCost(model.totalCost)}
                        </span>
                      </TableCell>
                    )}
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {model.strengths.slice(0, 2).map((s: string) => (
                          <Badge key={s} variant="secondary" className="text-xs">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredModels.slice(0, 6).map((model, i) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: modelsData[model.providerKey as keyof typeof modelsData]?.color }}
                    />
                    <span className="font-semibold">{model.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {model.provider}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground">{model.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Input</span>
                    <span className="font-mono">${model.input_price.toFixed(3)}/M</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Output</span>
                    <span className="font-mono">${model.output_price.toFixed(3)}/M</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Context</span>
                    <span>{(model.context_window / 1000).toFixed(0)}K</span>
                  </div>
                </div>

                {prompt && (
                  <div className="pt-2 border-t">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Est. Cost</span>
                      <span className={`font-mono font-medium ${model.totalCost === Math.min(...filteredModels.slice(0, 6).map(m => m.totalCost)) ? 'text-green-600 dark:text-green-400' : ''}`}>
                        {formatCost(model.totalCost)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1 pt-1">
                  {model.strengths.map((s: string) => (
                    <Badge key={s} variant="secondary" className="text-xs">
                      {s}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
