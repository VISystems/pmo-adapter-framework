import type { PMOAdapter, ToolId, InstallContext, InstallResult, TicketSpec, TicketRef, TicketUpdate, Comment, AttachmentSpec, WebhookVerifyResult } from './types.js';

export abstract class BaseAdapter implements PMOAdapter {
  abstract readonly toolId: ToolId;

  async installTemplates(_orgId: string, _ctx: InstallContext): Promise<InstallResult> {
    return { success: true, details: ['No templates to install'] };
  }

  async installCustomFields(_orgId: string, _ctx: InstallContext): Promise<InstallResult> {
    return { success: true, details: ['No custom fields to install'] };
  }

  async subscribeWebhooks(_orgId: string, _ctx: InstallContext): Promise<InstallResult> {
    return { success: true, details: ['No webhooks to subscribe'] };
  }

  abstract createTicket(orgId: string, ticket: TicketSpec): Promise<TicketRef>;
  abstract updateTicket(orgId: string, ticketId: string, update: TicketUpdate): Promise<void>;
  abstract addComment(orgId: string, ticketId: string, comment: Comment): Promise<void>;
  abstract attachFile(orgId: string, ticketId: string, file: AttachmentSpec): Promise<void>;
  abstract verifyInboundWebhook(rawBody: Uint8Array, headers: Headers): Promise<WebhookVerifyResult>;
}
