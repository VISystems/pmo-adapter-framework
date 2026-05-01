# Changelog

## [0.1.0] - Unreleased

- Initial release: PMO adapter framework
- Core: PMOAdapter interface, BaseAdapter, adapter registry
- Webhook handler with signature verification, dedup, error handling
- Stub adapters for Jira, Linear, ServiceNow, Azure DevOps, monday.com
- Typed errors: AdapterError, TicketNotFoundError, AuthenticationError
