# AI Projects (Azure OpenAI + Semantic Kernel + MCP in C#)

Three small projects that build on each other and on your insurance domain experience. Each should end up as its own GitHub repo with a README, an architecture diagram and a short demo.

## Project 1 — Policy Q&A assistant (RAG) · Days 10–13

**Goal:** Ask questions about insurance policy documents and get grounded answers with citations.

- .NET console or minimal API + **Semantic Kernel** + **Azure OpenAI** (chat + embedding deployments)
- Ingestion: chunk 3–5 sample policy documents, embed, store in a vector index (Azure AI Search or Cosmos DB vector search)
- Retrieval plugin (`[KernelFunction]`) used via function calling; answers cite the source chunk
- A function-invocation filter that logs every tool call
- 5 evaluation questions with expected answers

**Interview story:** chunking choices, hybrid vs vector search, how you measured groundedness.

## Project 2 — Claims MCP server in C# · Days 16–17, 22

**Goal:** Expose claims operations as tools any AI host can use.

- `ModelContextProtocol` NuGet package, stdio transport first:
  `AddMcpServer().WithStdioServerTransport().WithToolsFromAssembly()`
- Tools: `GetPolicy`, `SearchClaims`, `GetClaimStatus`, `ListRequiredDocuments` (fake data is fine)
- A resource (policy document) and a prompt ("summarise claim")
- Test with MCP Inspector, then connect to VS Code or Claude Desktop
- Day 22: HTTP transport (`ModelContextProtocol.AspNetCore`, `WithHttpTransport()` + `MapMcp()`), container, deploy to Azure Container Apps, notes on Entra ID auth

**Interview story:** why MCP, tool design (small, typed, described), stdout vs stderr, securing a remote server.

## Project 3 — Claims triage agents · Days 18–20

**Goal:** Multiple agents that triage a new claim using your MCP server.

- Agent 1 *Intake* extracts fields from the claim text; Agent 2 *Policy checker* verifies coverage via MCP tools; Agent 3 *Reviewer* recommends approve / reject / investigate
- Semantic Kernel agents (also read about Microsoft Agent Framework)
- Human approval before any "write" tool; iteration and token limits; token/cost logging
- Day 24: write the same agent loop with no framework, to show you understand what frameworks do
- Day 25: eval set run from a script, LLM-as-judge with a rubric

**Interview story:** orchestration pattern choice, safety (prompt injection, human-in-the-loop), cost per claim.
