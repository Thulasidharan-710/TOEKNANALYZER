import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Zap,
  Activity,
  BarChart,
  PieChart,
} from 'lucide-react';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
} from 'recharts';

const mockData = {
  totalPrompts: 12458,
  totalTokens: 8943200,
  totalSaved: 2847.50,
  avgOptimizationScore: 87.3,
  avgTokenReduction: 34.2,
  monthlyData: [
    { month: 'Jan', tokens: 520000, cost: 420, saved: 180 },
    { month: 'Feb', tokens: 680000, cost: 550, saved: 240 },
    { month: 'Mar', tokens: 890000, cost: 720, saved: 310 },
    { month: 'Apr', tokens: 1200000, cost: 980, saved: 420 },
    { month: 'May', tokens: 1560000, cost: 1270, saved: 540 },
    { month: 'Jun', tokens: 2100000, cost: 1710, saved: 730 },
  ],
  topModels: [
    { name: 'GPT-5', usage: 35, cost: 1240 },
    { name: 'Claude Sonnet 5', usage: 28, cost: 980 },
    { name: 'Gemini 2.5 Flash', usage: 22, cost: 340 },
    { name: 'Llama 4 Scout', usage: 15, cost: 180 },
  ],
};

const COLORS = ['#10a37f', '#d97757', '#4285f4', '#0668e1', '#fd492e', '#0f62fe'];

const recentActivity = [
  { date: '2026-06-12', model: 'GPT-5', tokens: 2450, cost: 0.024, saved: 0.008, score: 92 },
  { date: '2026-06-12', model: 'Claude Sonnet 5', tokens: 18900, cost: 0.189, saved: 0.045, score: 88 },
  { date: '2026-06-11', model: 'Gemini 2.5 Flash', tokens: 5600, cost: 0.003, saved: 0.001, score: 95 },
  { date: '2026-06-11', model: 'Llama 4 Scout', tokens: 128000, cost: 0.056, saved: 0.0, score: 78 },
  { date: '2026-06-10', model: 'GPT-5', tokens: 3400, cost: 0.034, saved: 0.012, score: 91 },
  { date: '2026-06-10', model: 'Claude Opus 5', tokens: 45000, cost: 0.675, saved: 0.125, score: 85 },
  { date: '2026-06-09', model: 'Gemini 2.5 Flash Lite', tokens: 1200, cost: 0.0005, saved: 0.0, score: 96 },
  { date: '2026-06-09', model: 'Mistral Large', tokens: 8900, cost: 0.071, saved: 0.023, score: 89 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <BarChart3 className="h-8 w-8 text-primary" />
          Analytics Dashboard
        </h1>
        <p className="text-muted-foreground">
          Track your token usage, costs, and optimization performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Prompts"
          value={mockData.totalPrompts.toLocaleString()}
          change="+12.5%"
          icon={Activity}
          color="text-blue-500"
        />
        <KPICard
          title="Total Tokens"
          value={`${(mockData.totalTokens / 1000000).toFixed(1)}M`}
          change="+23.1%"
          icon={Zap}
          color="text-yellow-500"
        />
        <KPICard
          title="Cost Saved"
          value={`$${mockData.totalSaved.toLocaleString()}`}
          change="+18.7%"
          icon={DollarSign}
          color="text-green-500"
        />
        <KPICard
          title="Avg. Opt. Score"
          value={`${mockData.avgOptimizationScore}%`}
          change="+5.2%"
          icon={TrendingUp}
          color="text-purple-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Usage Chart */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <BarChart className="h-4 w-4" />
              Monthly Token Usage & Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <ReBarChart data={mockData.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="tokens" name="Tokens Used" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" name="Cost Saved ($)" fill="hsl(var(--primary) / 0.3)" radius={[4, 4, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Model Distribution */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Model Usage Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <RePieChart>
                <Pie
                  data={mockData.topModels}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="usage"
                  nameKey="name"
                >
                  {mockData.topModels.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {mockData.topModels.map((model, i) => (
                <div key={model.name} className="flex items-center gap-2 text-sm">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-muted-foreground">{model.name}</span>
                  <span className="ml-auto font-medium">{model.usage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Recent Analyses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Model</th>
                  <th className="text-right py-3 px-4 font-medium">Tokens</th>
                  <th className="text-right py-3 px-4 font-medium">Cost</th>
                  <th className="text-right py-3 px-4 font-medium">Saved</th>
                  <th className="text-center py-3 px-4 font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-muted-foreground">{row.date}</td>
                    <td className="py-3 px-4 font-medium">{row.model}</td>
                    <td className="py-3 px-4 text-right">{row.tokens.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right">${row.cost.toFixed(4)}</td>
                    <td className="py-3 px-4 text-right text-green-600 dark:text-green-400">
                      ${row.saved.toFixed(4)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          row.score >= 90
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : row.score >= 80
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}
                      >
                        {row.score}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function KPICard({ title, value, change, icon: Icon, color }: {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
}) {
  const isPositive = change.startsWith('+');
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardContent className="p-5 space-y-3">
          <div className={`inline-flex p-2 rounded-lg ${color.replace('text-', 'bg-').replace('500', '500/10')}`}>
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
          <div>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-sm text-muted-foreground">{title}</div>
          </div>
          <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {change} from last month
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
