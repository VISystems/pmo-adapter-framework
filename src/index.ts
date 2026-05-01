export type { PMOAdapter, ToolId, InstallContext, InstallResult, TicketSpec, TicketRef, TicketUpdate, Comment, AttachmentSpec, WebhookVerifyResult } from './core/types.js';
export { BaseAdapter } from './core/base-adapter.js';
export { registerAdapter, getAdapter, listAdapters, requireAdapter } from './core/registry.js';
export { handleInboundWebhook } from './webhook/handler.js';
export type { WebhookEvent, WebhookHandlerOptions } from './webhook/handler.js';
export { AdapterError, TicketNotFoundError, AuthenticationError } from './util/errors.js';

export { JiraAdapter } from './adapters/jira/adapter.js';
export { LinearAdapter } from './adapters/linear/adapter.js';
export { ServicenowAdapter } from './adapters/servicenow/adapter.js';
export { AzureDevopsAdapter } from './adapters/azure-devops/adapter.js';
export { MondayAdapter } from './adapters/monday/adapter.js';
