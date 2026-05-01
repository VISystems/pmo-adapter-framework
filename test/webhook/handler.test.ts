import { describe, it, expect, beforeEach } from 'vitest';
import { handleInboundWebhook } from '../../src/webhook/handler.js';
import { registerAdapter } from '../../src/core/registry.js';
import { BaseAdapter } from '../../src/core/base-adapter.js';
import type { ToolId, TicketSpec, TicketRef, TicketUpdate, Comment, AttachmentSpec, WebhookVerifyResult } from '../../src/core/types.js';

class TestAdapter extends BaseAdapter {
  readonly toolId: ToolId = 'jira';
  async createTicket(): Promise<TicketRef> { return { ticketId: '1', url: '' }; }
  async updateTicket(): Promise<void> {}
  async addComment(): Promise<void> {}
  async attachFile(): Promise<void> {}
  async verifyInboundWebhook(): Promise<WebhookVerifyResult> {
    return { valid: true, eventId: 'evt-1', eventType: 'ticket.updated', payload: { key: 'TEST-1' } };
  }
}

class InvalidAdapter extends TestAdapter {
  async verifyInboundWebhook(): Promise<WebhookVerifyResult> {
    return { valid: false };
  }
}

describe('handleInboundWebhook', () => {
  beforeEach(() => { registerAdapter(new TestAdapter()); });

  it('returns 200 for valid webhook', async () => {
    const events: unknown[] = [];
    const result = await handleInboundWebhook('jira', 'org-1', new Uint8Array(), new Headers(), {
      onEvent: async (e) => { events.push(e); },
    });
    expect(result.status).toBe(200);
    expect(events).toHaveLength(1);
  });

  it('returns 200 for duplicate event', async () => {
    const result = await handleInboundWebhook('jira', 'org-1', new Uint8Array(), new Headers(), {
      onEvent: async () => {},
      dedup: async () => true,
    });
    expect(result.status).toBe(200);
    expect(result.body).toContain('Duplicate');
  });

  it('returns 401 for invalid signature', async () => {
    registerAdapter(new InvalidAdapter());
    const result = await handleInboundWebhook('jira', 'org-1', new Uint8Array(), new Headers(), {
      onEvent: async () => {},
    });
    expect(result.status).toBe(401);
  });

  it('returns 500 on handler error', async () => {
    registerAdapter(new TestAdapter());
    const errors: Error[] = [];
    const result = await handleInboundWebhook('jira', 'org-1', new Uint8Array(), new Headers(), {
      onEvent: async () => { throw new Error('processing failed'); },
      onError: (err) => { errors.push(err); },
    });
    expect(result.status).toBe(500);
    expect(errors).toHaveLength(1);
  });
});
