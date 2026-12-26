#!/usr/bin/env node
/**
 * Read-only health check for AL-KARA Cosmetics MCP endpoint.
 */

const MCP_ENDPOINT = 'https://agent.alkaratr.com/mcp';

async function checkMcpEndpoint() {
  const res = await fetch(MCP_ENDPOINT, {
    method: 'GET',
    headers: {
      Accept: 'application/json, text/event-stream',
      'User-Agent': 'alkara-store-mcp-check/1.0',
    },
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.text();
  console.log(JSON.stringify({ endpoint: MCP_ENDPOINT, status: res.status, bytes: body.length }));
  if (res.status >= 500) {
    process.exit(1);
  }
}

checkMcpEndpoint().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
