import type { PMOAdapter, ToolId } from './types.js';

const adapters = new Map<ToolId, PMOAdapter>();

export function registerAdapter(adapter: PMOAdapter): void {
  adapters.set(adapter.toolId, adapter);
}

export function getAdapter(toolId: ToolId): PMOAdapter | undefined {
  return adapters.get(toolId);
}

export function listAdapters(): ToolId[] {
  return [...adapters.keys()];
}

export function requireAdapter(toolId: ToolId): PMOAdapter {
  const adapter = adapters.get(toolId);
  if (!adapter) {
    throw new Error(`No adapter registered for tool: ${toolId}. Available: ${listAdapters().join(', ')}`);
  }
  return adapter;
}
