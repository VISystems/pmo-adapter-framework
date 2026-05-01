import { describe, it, expect } from 'vitest';
import { JiraAdapter } from '../../src/adapters/jira/adapter.js';

describe('BaseAdapter defaults', () => {
  const adapter = new JiraAdapter('https://jira.example.com', 'token');

  it('installTemplates returns success by default', async () => {
    const result = await adapter.installTemplates('org-1', { credentials: {} });
    expect(result.success).toBe(true);
  });

  it('installCustomFields returns success by default', async () => {
    const result = await adapter.installCustomFields('org-1', { credentials: {} });
    expect(result.success).toBe(true);
  });

  it('subscribeWebhooks returns success by default', async () => {
    const result = await adapter.subscribeWebhooks('org-1', { credentials: {} });
    expect(result.success).toBe(true);
  });
});
