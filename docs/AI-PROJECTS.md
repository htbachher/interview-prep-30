# AI Projects (Azure OpenAI + Semantic Kernel + MCP in C# + Claude Agent SDK)

Three small projects that build on each other and on your insurance domain experience. Each should end up as its own GitHub repo with a README, an architecture diagram and a short demo.

## Project 1 — Policy Q&A assistant (RAG) · Days 17, 20, 22, 23

**Goal:** Ask questions about insurance policy documents and get grounded answers with citations.

- .NET console or minimal API + **Semantic Kernel** + **Azure OpenAI** (chat + embedding deployments)
- Ingestion: chunk 3–5 sample policy documents, embed, store in a vector index (Azure AI Search or Cosmos DB vector search)
- Retrieval plugin (`[KernelFunction]`) used via function calling; answers cite the source chunk
- A function-invocation filter that logs every tool call
- 5 evaluation questions with expected answers

- Days 20, 38, 45: Azure AI Search index with vector + metadata fields, hybrid search + semantic ranker, then recall@k and groundedness on your eval set

**Interview story:** chunking choices, hybrid vs vector search, how you measured groundedness.

## Project 2 — Claims MCP server in C# · Days 23 (MCP concepts), 25, 27, 35, 43

**Goal:** Expose claims operations as tools any AI host can use.

- `ModelContextProtocol` NuGet package, stdio transport first:
  `AddMcpServer().WithStdioServerTransport().WithToolsFromAssembly()`
- Tools: `GetPolicy`, `SearchClaims`, `GetClaimStatus`, `ListRequiredDocuments` (fake data is fine)
- A resource (policy document) and a prompt ("summarise claim")
- Test with MCP Inspector, then connect to VS Code or Claude Desktop
- Day 35: HTTP transport (`ModelContextProtocol.AspNetCore`, `WithHttpTransport()` + `MapMcp()`), container, deploy to Azure Container Apps, notes on Entra ID auth

**Interview story:** why MCP, tool design (small, typed, described), stdout vs stderr, securing a remote server.

## Project 3 — Claims triage agents · Days 29 (design), 30, 32, 36

**Goal:** Multiple agents that triage a new claim using your MCP server.

- Agent 1 *Intake* extracts fields from the claim text; Agent 2 *Policy checker* verifies coverage via MCP tools; Agent 3 *Reviewer* recommends approve / reject / investigate
- Semantic Kernel agents (also read about Microsoft Agent Framework)
- Human approval before any "write" tool; iteration and token limits; token/cost logging
- Day 41: write the same agent loop with no framework, to show you understand what frameworks do
- Days 31, 42: eval set, then run it from a script with LLM-as-judge, LLM-as-judge with a rubric

- Days 35, 37, 38, 41: the same idea with the **Claude Agent SDK** — first agent with `query()`, allowed tools, permissions and hooks, a custom tool through an MCP server, then 2 subagents (policy checker, reviewer) the main agent delegates to
- Day 44: connect your C# MCP server (Project 2) to the Agent SDK agent and run triage end to end with an orchestrator + 2 subagents

**Interview story:** orchestration pattern choice, safety (prompt injection, human-in-the-loop), cost per claim, and when to use subagents (separate context, parallel side tasks) vs one agent. Compare Semantic Kernel and the Claude Agent SDK.
