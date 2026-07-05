import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Zap,
  Sparkles,
  Cpu,
  BarChart3,
  ArrowRight,
  CheckCircle,
  DollarSign,
  Shield,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Token Analysis',
    description: 'Real-time token counting with support for 20+ AI models across all major providers.',
    href: '/analyzer',
  },
  {
    icon: Sparkles,
    title: 'Prompt Optimization',
    description: 'Detect inefficiencies, filler words, and redundancies to reduce token usage.',
    href: '/optimizer',
  },
  {
    icon: Cpu,
    title: 'Model Comparison',
    description: 'Compare costs, context windows, and capabilities across all supported models.',
    href: '/models',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track usage patterns, cost trends, and optimization scores over time.',
    href: '/dashboard',
  },
  {
    icon: DollarSign,
    title: 'Cost Calculator',
    description: 'Calculate per-request and monthly costs with configurable request volumes.',
    href: '/analyzer',
  },
  {
    icon: Shield,
    title: 'Context Analysis',
    description: 'Monitor context window usage with safe, warning, and critical thresholds.',
    href: '/analyzer',
  },
];

const stats = [
  { label: 'Models Supported', value: '20+' },
  { label: 'Providers', value: '6' },
  { label: 'API Endpoints', value: '4' },
  { label: 'Avg. Cost Savings', value: '35%' },
];

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 px-6 py-16 md:py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              <Sparkles className="h-4 w-4" />
              Now with GPT-5 & Claude 5 support
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Optimize Your AI
              <span className="block text-primary">Token Costs</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Enterprise-grade token analysis, cost estimation, and prompt optimization 
            for 20+ AI models across OpenAI, Anthropic, Google, Meta, Mistral, and IBM.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button size="lg" asChild>
              <Link to="/analyzer" className="gap-2">
                <Zap className="h-4 w-4" />
                Start Analyzing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/optimizer" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Optimize Prompt
              </Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center space-y-1">
                <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold">Everything You Need</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools for token analysis, cost optimization, and model selection.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to={feature.href}
                  className="group block rounded-xl border bg-card p-6 hover:shadow-md transition-all hover:border-primary/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to optimize your AI token usage and reduce costs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Paste Your Prompt',
              description: 'Enter your prompt and expected output to get started with the analysis.',
              icon: Zap,
            },
            {
              step: '02',
              title: 'Get Analysis',
              description: 'Receive detailed token counts, cost estimates, and optimization suggestions.',
              icon: BarChart3,
            },
            {
              step: '03',
              title: 'Optimize & Save',
              description: 'Apply optimizations to reduce tokens by up to 40% and cut costs significantly.',
              icon: CheckCircle,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative text-center space-y-4 p-6"
              >
                <div className="text-6xl font-bold text-primary/10 absolute top-0 left-1/2 -translate-x-1/2">
                  {item.step}
                </div>
                <div className="relative pt-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 p-8 md:p-12 text-center space-y-6">
        <h2 className="text-3xl font-bold">Ready to Optimize?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Start analyzing your prompts and discover how much you can save on AI token costs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link to="/analyzer" className="gap-2">
              <Zap className="h-4 w-4" />
              Launch Analyzer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/api-docs" className="gap-2">
              <Cpu className="h-4 w-4" />
              View API Docs
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
