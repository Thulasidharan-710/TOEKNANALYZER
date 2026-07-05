import type { ModelsData, ModelConfig } from '@/types';

export type { ModelConfig };

export const modelsData: ModelsData = {
  openai: {
    name: 'OpenAI',
    color: '#10a37f',
    models: {
      'gpt-5': {
        name: 'GPT-5',
        input_price: 1.25,
        output_price: 10.00,
        context_window: 128000,
        description: 'Most capable multimodal model, best for complex tasks',
        strengths: ['Complex reasoning', 'Creative writing', 'Code generation', 'Analysis'],
      },
      'gpt-5-mini': {
        name: 'GPT-5 Mini',
        input_price: 0.30,
        output_price: 1.20,
        context_window: 128000,
        description: 'Fast, lightweight model for simpler tasks',
        strengths: ['Speed', 'Cost efficiency', 'Simple tasks', 'Chat'],
      },
      'gpt-5-nano': {
        name: 'GPT-5 Nano',
        input_price: 0.10,
        output_price: 0.40,
        context_window: 128000,
        description: 'Fastest model for simple, high-volume tasks',
        strengths: ['Maximum speed', 'Lowest cost', 'Classification', 'Summarization'],
      },
      'gpt-4.1': {
        name: 'GPT-4.1',
        input_price: 2.00,
        output_price: 8.00,
        context_window: 128000,
        description: 'Reliable model with broad capabilities',
        strengths: ['General purpose', 'Balanced performance', 'Reliability'],
      },
      'gpt-4o': {
        name: 'GPT-4o',
        input_price: 2.50,
        output_price: 10.00,
        context_window: 128000,
        description: 'Flagship multimodal model',
        strengths: ['Vision', 'Audio', 'Multimodal', 'Complex tasks'],
      },
    },
  },
  anthropic: {
    name: 'Anthropic',
    color: '#d97757',
    models: {
      'claude-opus-5': {
        name: 'Claude Opus 5',
        input_price: 5.00,
        output_price: 25.00,
        context_window: 200000,
        description: 'Most capable model for complex reasoning and coding',
        strengths: ['Deep reasoning', 'Code analysis', 'Research', 'Long context'],
      },
      'claude-sonnet-5': {
        name: 'Claude Sonnet 5',
        input_price: 3.00,
        output_price: 15.00,
        context_window: 200000,
        description: 'Best balance of intelligence and speed',
        strengths: ['Balanced performance', 'Coding', 'Analysis', 'Writing'],
      },
      'claude-haiku-5': {
        name: 'Claude Haiku 5',
        input_price: 0.25,
        output_price: 1.25,
        context_window: 200000,
        description: 'Fastest Claude model for lightweight actions',
        strengths: ['Speed', 'Cost efficiency', 'Simple tasks', 'Classification'],
      },
    },
  },
  google: {
    name: 'Google',
    color: '#4285f4',
    models: {
      'gemini-2.5-pro': {
        name: 'Gemini 2.5 Pro',
        input_price: 1.25,
        output_price: 10.00,
        context_window: 1000000,
        description: 'Advanced reasoning and multimodal understanding',
        strengths: ['Long context', 'Multimodal', 'Reasoning', 'Code'],
      },
      'gemini-2.5-flash': {
        name: 'Gemini 2.5 Flash',
        input_price: 0.15,
        output_price: 0.60,
        context_window: 1000000,
        description: 'Fast, cost-efficient for high-volume tasks',
        strengths: ['Speed', 'Cost efficiency', 'Long context', 'Summarization'],
      },
      'gemini-2.5-flash-lite': {
        name: 'Gemini 2.5 Flash Lite',
        input_price: 0.075,
        output_price: 0.30,
        context_window: 1000000,
        description: 'Most cost-effective model for simple tasks',
        strengths: ['Lowest cost', 'Speed', 'Basic tasks', 'Classification'],
      },
    },
  },
  meta: {
    name: 'Meta',
    color: '#0668e1',
    models: {
      'llama-4-scout': {
        name: 'Llama 4 Scout',
        input_price: 0.15,
        output_price: 0.60,
        context_window: 128000,
        description: 'Efficient model for general-purpose tasks',
        strengths: ['Cost efficiency', 'General purpose', 'Chat', 'Classification'],
      },
      'llama-4-maverick': {
        name: 'Llama 4 Maverick',
        input_price: 0.20,
        output_price: 0.80,
        context_window: 128000,
        description: 'More capable model for complex reasoning',
        strengths: ['Reasoning', 'Coding', 'Analysis', 'Balanced'],
      },
    },
  },
  mistral: {
    name: 'Mistral',
    color: '#fd492e',
    models: {
      'mistral-large': {
        name: 'Mistral Large',
        input_price: 2.00,
        output_price: 6.00,
        context_window: 128000,
        description: 'Top-tier reasoning and instruction following',
        strengths: ['Reasoning', 'Coding', 'Math', 'Analysis'],
      },
      'mistral-medium': {
        name: 'Mistral Medium',
        input_price: 0.60,
        output_price: 1.80,
        context_window: 128000,
        description: 'Efficient model with strong performance',
        strengths: ['Balanced', 'Cost efficient', 'General purpose'],
      },
    },
  },
  ibm: {
    name: 'IBM',
    color: '#0f62fe',
    models: {
      'granite-13b': {
        name: 'Granite 13B',
        input_price: 0.60,
        output_price: 1.20,
        context_window: 8192,
        description: 'Enterprise-focused model for business tasks',
        strengths: ['Enterprise', 'Business tasks', 'Compliance', 'On-premise'],
      },
      'granite-34b': {
        name: 'Granite 34B',
        input_price: 1.00,
        output_price: 2.00,
        context_window: 8192,
        description: 'Larger enterprise model for complex tasks',
        strengths: ['Complex reasoning', 'Enterprise', 'Code generation'],
      },
    },
  },
};

export interface FlatModel {
  id: string;
  provider: string;
  providerKey: string;
  name: string;
  input_price: number;
  output_price: number;
  context_window: number;
  description: string;
  strengths: string[];
}

export const allModels: FlatModel[] = Object.entries(modelsData).flatMap(([providerKey, provider]) =>
  Object.entries(provider.models).map(([modelKey, model]) => {
    const m = model as ModelConfig;
    return {
      id: `${providerKey}:${modelKey}`,
      provider: provider.name,
      providerKey,
      name: m.name,
      input_price: m.input_price,
      output_price: m.output_price,
      context_window: m.context_window,
      description: m.description,
      strengths: m.strengths,
    };
  })
);

export function getModelConfig(modelId: string): { provider: string; providerKey: string; model: ModelConfig } | null {
  const [providerKey, modelKey] = modelId.split(':');
  const provider = modelsData[providerKey as keyof ModelsData];
  if (!provider) return null;
  const model = provider.models[modelKey] as ModelConfig | undefined;
  if (!model) return null;
  return { provider: provider.name, providerKey, model };
}
