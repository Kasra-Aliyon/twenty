import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { SERVER_NAME, SERVER_VERSION } from './constants.js';
import { registerAllTools } from './tools/register-all.js';
import type { ToolDependencies } from './types.js';

export const createMcpServer = (dependencies: ToolDependencies): McpServer => {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      version: SERVER_VERSION,
    },
    {
      instructions:
        'Use twenty_list_objects and twenty_describe_object to discover live object and field names before generic records, saved views, or dashboard charts. Prefer read-only tools. Use the dedicated twenty_search_linkedin_* tools for downloaded LinkedIn messages, contacts, connections, invitations, and runner actions; use twenty_search_linkedin_activity for a cross-source time window. Call twenty_get_sequence_capabilities before building an outreach sequence so conditions, Yes/No branches, automated versus manual execution, LinkedIn actions, phone enrichment, and task continuation are configured correctly. Call twenty_validate_sequence before activation to get the exact server readiness blockers and non-blocking timing warnings without changing state. Only perform mutations the user requested, and only pass confirm=true after explicit confirmation of the exact targets. twenty_delete_record is recoverable; the advanced twenty_destroy_record is irreversible. Use Apollo enrichment only when the user explicitly requests enrichment and confirms every target. A request to add a person or company authorizes record creation only. Apollo is a paid external service and phone results can arrive asynchronously. Email sending, campaigns, sequence activation/enrollment, enrollment skipping, and LinkedIn tools trigger or can accelerate external outreach. Preview campaign audiences before sending. User-owned email, drafts, connected accounts, record timelines, LinkedIn records, and Apollo enrichment require TWENTY_USER_TOKEN. Paginate large reads with next_cursor.',
    },
  );

  registerAllTools(server, dependencies);

  return server;
};
