# @visystems/pmo-adapter-framework

Framework for building PMO tool adapters. Provides a common interface for ticket management, webhook handling, and integration lifecycle across Jira, Linear, ServiceNow, Azure DevOps, and monday.com.

## Architecture

```
PMOAdapter interface
├── createTicket()          → Create ticket in customer's PMO
├── updateTicket()          → Update ticket status/fields
├── addComment()            → Post comment (eval results, SEU debit)
├── attachFile()            → Attach reports/artifacts
├── verifyInboundWebhook()  → Validate webhook signatures
├── installTemplates()      → Install ticket templates
├── installCustomFields()   → Install VISystems custom fields
└── subscribeWebhooks()     → Register webhook subscriptions
```

## Supported Tools

| Tool | Adapter Class | Status |
|------|--------------|--------|
| Jira | `JiraAdapter` | Stub (implement per-customer) |
| Linear | `LinearAdapter` | Stub |
| ServiceNow | `ServicenowAdapter` | Stub |
| Azure DevOps | `AzureDevopsAdapter` | Stub |
| monday.com | `MondayAdapter` | Stub |

## Usage

```typescript
import { registerAdapter, requireAdapter, handleInboundWebhook } from '@visystems/pmo-adapter-framework';
import { JiraAdapter } from '@visystems/pmo-adapter-framework';

// Register adapter
registerAdapter(new JiraAdapter('https://mycompany.atlassian.net', process.env.JIRA_TOKEN!));

// Create a ticket
const adapter = requireAdapter('jira');
const ref = await adapter.createTicket('org-123', {
  title: 'Migration Pass: Sonnet 4.5 → 4.6',
  description: 'Automated migration analysis detected regressions.',
  priority: 'high',
  capability: 'Sonnet/Opus/Haiku Migration Pass',
  seuEstimate: 40,
});

// Handle inbound webhook
const result = await handleInboundWebhook('jira', 'org-123', body, headers, {
  onEvent: async (event) => { /* process ticket update */ },
  dedup: async (eventId) => { /* check if already processed */ return false; },
});
```

## Building Custom Adapters

Extend `BaseAdapter` for new PMO tools:

```typescript
import { BaseAdapter } from '@visystems/pmo-adapter-framework';

export class AsanaAdapter extends BaseAdapter {
  readonly toolId = 'asana' as any;
  // Implement required methods...
}
```

## License

Apache 2.0
