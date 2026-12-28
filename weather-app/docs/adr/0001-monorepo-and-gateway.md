# ADR 0001: Monorepo with a GraphQL gateway in front of REST services
Status: Proposed
Context: One team, shared types, need for independent deploys of services.
Decision: npm workspaces monorepo. Clients talk GraphQL to the gateway only. Services expose REST internally.
Consequences: Gateway is a single point to secure and observe. Shared contracts package keeps types in sync.
