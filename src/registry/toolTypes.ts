export type ToolType =
  | 'converter' | 'generator' | 'calculator' | 'editor' | 'viewer'
  | 'analyzer' | 'optimizer' | 'formatter' | 'cleaner' | 'encoder' | 'validator';

export interface ToolTypeMeta {
  id: ToolType;
  name: string;
  description: string;
  emoji: string;
}

export const TOOL_TYPES: ToolTypeMeta[] = [
  { id: 'converter',  name: 'Converters',  description: 'Change one format to another',       emoji: '🔄' },
  { id: 'generator',  name: 'Generators',  description: 'Create something new',                emoji: '✨' },
  { id: 'calculator', name: 'Calculators', description: 'Compute values',                      emoji: '🧮' },
  { id: 'editor',     name: 'Editors',     description: 'Modify existing content',             emoji: '✏️' },
  { id: 'viewer',     name: 'Viewers',     description: 'Inspect content',                     emoji: '👁️' },
  { id: 'analyzer',   name: 'Analyzers',   description: 'Extract or measure data',             emoji: '🔍' },
  { id: 'optimizer',  name: 'Optimizers',  description: 'Reduce or compress',                  emoji: '📉' },
  { id: 'formatter',  name: 'Formatters',  description: 'Beautify or restructure text',        emoji: '📐' },
  { id: 'cleaner',    name: 'Cleaners',    description: 'Fix, clean or dedupe data',           emoji: '🧹' },
  { id: 'encoder',    name: 'Encoders',    description: 'Encode or decode values',             emoji: '🔐' },
  { id: 'validator',  name: 'Validators',  description: 'Check correctness',                   emoji: '✅' },
];

export const getToolTypeMeta = (id: string) => TOOL_TYPES.find(t => t.id === id);
