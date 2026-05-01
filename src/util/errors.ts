export class AdapterError extends Error {
  constructor(message: string, public readonly toolId: string, public readonly code: string) {
    super(message);
    this.name = 'AdapterError';
  }
}

export class TicketNotFoundError extends AdapterError {
  constructor(toolId: string, ticketId: string) {
    super(`Ticket ${ticketId} not found`, toolId, 'TICKET_NOT_FOUND');
    this.name = 'TicketNotFoundError';
  }
}

export class AuthenticationError extends AdapterError {
  constructor(toolId: string) {
    super(`Authentication failed for ${toolId}`, toolId, 'AUTH_FAILED');
    this.name = 'AuthenticationError';
  }
}
