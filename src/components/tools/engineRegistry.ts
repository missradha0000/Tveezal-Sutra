import type { ComponentType } from 'react';
import type { ToolDefinition } from '../../data/tools';

export interface ToolEngineProps {
  tool: ToolDefinition;
}

/**
 * Pluggable client-side engine registry.
 * In upcoming prompts, register each working client-side tool component here
 * by its slug (e.g., 'merge-pdf': MergePdfEngine) and ToolDetailPage will mount
 * it automatically inside the above-the-fold workspace.
 */
export const TOOL_ENGINE_REGISTRY: Partial<
  Record<string, ComponentType<ToolEngineProps>>
> = {};
