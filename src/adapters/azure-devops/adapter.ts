import { BaseAdapter } from '../../core/base-adapter.js';
import type { ToolId, TicketSpec, TicketRef, TicketUpdate, Comment, AttachmentSpec, WebhookVerifyResult } from '../../core/types.js';

export class AzureDevopsAdapter extends BaseAdapter {
  readonly toolId: ToolId = 'azure-devops';

  constructor(private readonly baseUrl: string, private readonly apiToken: string) {
    super();
  }

  async createTicket(_orgId: string, ticket: TicketSpec): Promise<TicketRef> {
    return { ticketId: 'stub-id', url: `${this.baseUrl}/ticket/stub-id`, key: ticket.title };
  }

  async updateTicket(_orgId: string, _ticketId: string, _update: TicketUpdate): Promise<void> {}
  async addComment(_orgId: string, _ticketId: string, _comment: Comment): Promise<void> {}
  async attachFile(_orgId: string, _ticketId: string, _file: AttachmentSpec): Promise<void> {}

  async verifyInboundWebhook(_rawBody: Uint8Array, _headers: Headers): Promise<WebhookVerifyResult> {
    return { valid: false, eventType: 'unknown' };
  }
}
