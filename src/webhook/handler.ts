import type { PMOAdapter, WebhookVerifyResult, ToolId } from '../core/types.js';
import { requireAdapter } from '../core/registry.js';

export interface WebhookEvent {
  toolId: ToolId;
  orgId: string;
  eventId: string;
  eventType: string;
  payload: Record<string, unknown>;
  receivedAt: string;
}

export interface WebhookHandlerOptions {
  onEvent: (event: WebhookEvent) => Promise<void>;
  onError?: (error: Error, event?: WebhookEvent) => void;
  dedup?: (eventId: string) => Promise<boolean>;
}

export async function handleInboundWebhook(
  toolId: ToolId,
  orgId: string,
  rawBody: Uint8Array,
  headers: Headers,
  options: WebhookHandlerOptions,
): Promise<{ status: number; body: string }> {
  const adapter = requireAdapter(toolId);

  let verification: WebhookVerifyResult;
  try {
    verification = await adapter.verifyInboundWebhook(rawBody, headers);
  } catch {
    return { status: 401, body: 'Webhook verification failed' };
  }

  if (!verification.valid) {
    return { status: 401, body: 'Invalid webhook signature' };
  }

  if (verification.eventId && options.dedup) {
    const isDuplicate = await options.dedup(verification.eventId);
    if (isDuplicate) {
      return { status: 200, body: 'Duplicate event (no-op)' };
    }
  }

  const event: WebhookEvent = {
    toolId, orgId,
    eventId: verification.eventId ?? crypto.randomUUID(),
    eventType: verification.eventType ?? 'unknown',
    payload: verification.payload ?? {},
    receivedAt: new Date().toISOString(),
  };

  try {
    await options.onEvent(event);
  } catch (err) {
    options.onError?.(err as Error, event);
    return { status: 500, body: 'Internal processing error' };
  }

  return { status: 200, body: 'OK' };
}
