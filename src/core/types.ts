export type ToolId = 'jira' | 'linear' | 'servicenow' | 'azure-devops' | 'monday';

export interface InstallContext {
  projectKey?: string;
  boardId?: string;
  credentials: Record<string, string>;
}

export interface InstallResult {
  success: boolean;
  details: string[];
  errors?: string[];
}

export interface TicketSpec {
  title: string;
  description: string;
  type?: string;
  priority?: 'critical' | 'high' | 'medium' | 'low';
  labels?: string[];
  assignee?: string;
  customFields?: Record<string, unknown>;
  capability?: string;
  seuEstimate?: number;
}

export interface TicketRef {
  ticketId: string;
  url: string;
  key?: string;
}

export interface TicketUpdate {
  status?: string;
  priority?: string;
  assignee?: string;
  customFields?: Record<string, unknown>;
}

export interface Comment {
  body: string;
  format?: 'markdown' | 'plain';
  author?: string;
}

export interface AttachmentSpec {
  filename: string;
  contentType: string;
  data: Buffer | Uint8Array;
}

export interface WebhookVerifyResult {
  valid: boolean;
  eventId?: string;
  eventType?: string;
  payload?: Record<string, unknown>;
}

export interface PMOAdapter {
  readonly toolId: ToolId;
  installTemplates(orgId: string, ctx: InstallContext): Promise<InstallResult>;
  installCustomFields(orgId: string, ctx: InstallContext): Promise<InstallResult>;
  subscribeWebhooks(orgId: string, ctx: InstallContext): Promise<InstallResult>;
  createTicket(orgId: string, ticket: TicketSpec): Promise<TicketRef>;
  updateTicket(orgId: string, ticketId: string, update: TicketUpdate): Promise<void>;
  addComment(orgId: string, ticketId: string, comment: Comment): Promise<void>;
  attachFile(orgId: string, ticketId: string, file: AttachmentSpec): Promise<void>;
  verifyInboundWebhook(rawBody: Uint8Array, headers: Headers): Promise<WebhookVerifyResult>;
}
