import { describe, it, expect } from 'vitest';
import { JiraAdapter } from '../../src/adapters/jira/adapter.js';

describe('JiraAdapter', () => {
  const adapter = new JiraAdapter('https://jira.example.com', 'token');

  it('has correct toolId', () => {
    expect(adapter.toolId).toBe('jira');
  });

  it('createTicket returns a stub ref', async () => {
    const ref = await adapter.createTicket('org-1', {
      title: 'Test ticket', description: 'Test', priority: 'high',
    });
    expect(ref.ticketId).toBeDefined();
    expect(ref.url).toContain('jira.example.com');
  });

  it('verifyInboundWebhook returns invalid (stub)', async () => {
    const result = await adapter.verifyInboundWebhook(new Uint8Array(), new Headers());
    expect(result.valid).toBe(false);
  });
});
