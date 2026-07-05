import { encodingForModel } from 'js-tiktoken';

let encoder: ReturnType<typeof encodingForModel> | null = null;

try {
  encoder = encodingForModel('gpt-4o');
} catch {
  // Fallback to approximate token counting
}

export function countTokens(text: string): number {
  if (!text || text.trim().length === 0) return 0;
  
  if (encoder) {
    try {
      return encoder.encode(text).length;
    } catch {
      // Fallback
    }
  }
  
  // Fallback: approximate token count
  // On average, 1 token ≈ 4 characters for English text
  return Math.ceil(text.length / 4);
}

export function analyzeText(text: string) {
  const trimmed = text.trim();
  
  return {
    characters: trimmed.length,
    words: trimmed.length > 0 ? trimmed.split(/\s+/).length : 0,
    sentences: trimmed.length > 0 ? trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0,
    paragraphs: trimmed.length > 0 ? trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0,
    avgWordLength: trimmed.length > 0 ? (trimmed.replace(/\s/g, '').length / trimmed.split(/\s+/).length).toFixed(1) : '0',
    avgSentenceLength: trimmed.length > 0 ? (trimmed.split(/\s+/).length / Math.max(1, trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length)).toFixed(1) : '0',
  };
}

export function estimateOutputTokens(inputTokens: number, task: string = 'general'): number {
  // Output tokens are typically 20-80% of input tokens depending on the task
  const ratios: Record<string, number> = {
    general: 0.4,
    summarize: 0.2,
    expand: 1.5,
    code: 0.8,
    chat: 0.3,
    creative: 0.8,
    analysis: 0.6,
  };
  
  return Math.round(inputTokens * (ratios[task] || ratios.general));
}
