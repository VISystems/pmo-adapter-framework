import { describe, it, expect, beforeEach } from 'vitest';
import { registerAdapter, getAdapter, listAdapters, requireAdapter } from '../../src/core/registry.js';
import { JiraAdapter } from '../../src/adapters/jira/adapter.js';

describe('AdapterRegistry', () => {
  beforeEach(() => {
    registerAdapter(new JiraAdapter('https://jira.example.com', 'token'));
  });

  it('registers and retrieves an adapter', () => {
    const adapter = getAdapter('jira');
    expect(adapter).toBeDefined();
    expect(adapter!.toolId).toBe('jira');
  });

  it('returns undefined for unregistered adapter', () => {
    expect(getAdapter('monday')).toBeUndefined();
  });

  it('lists registered adapters', () => {
    expect(listAdapters()).toContain('jira');
  });

  it('requireAdapter throws for unregistered', () => {
    expect(() => requireAdapter('monday')).toThrow('No adapter registered');
  });

  it('requireAdapter returns registered adapter', () => {
    expect(requireAdapter('jira').toolId).toBe('jira');
  });
});
