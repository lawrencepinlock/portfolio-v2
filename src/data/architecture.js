/**
 * Conceptual, anonymized reference workflows illustrating common backend
 * patterns in digital remittance integrations and loan services platforms.
 * These do NOT depict confidential employer implementations or schemas.
 */
export const architectureWorkflows = [
  {
    id: "remittance",
    label: "Remittance Integration",
    protocolSummary: "REST + gRPC",
    description:
      "Conceptual flow showing how a client request travels through an API boundary, internal service layer, and partner adapter when integrating external remittance providers.",
    disclaimer: "Conceptual reference pattern (anonymized, non-proprietary).",
    contracts: {
      rest: {
        label: "POST /v1/remittances/transfers",
        snippet: `{
  "referenceId": "remit_01J9X...",
  "corridor": "USD_PHP",
  "amount": { "value": "250.00", "currency": "USD" },
  "status": "PROCESSING",
  "partner": "normalized_adapter"
}`,
      },
      grpc: {
        label: "remittance.v1.TransferService",
        snippet: `service TransferService {
  rpc CreateTransfer (CreateTransferRequest) returns (TransferReply);
}

message CreateTransferRequest {
  string reference_id = 1;
  string corridor = 2;
  string amount_minor = 3;
}`,
      },
    },
    nodes: [
      {
        id: "client",
        title: "Client Application",
        protocol: "HTTPS / JSON",
        role: "Submits quote, transfer initiation, and status check requests.",
        notes: [
          "Collects validated sender and beneficiary input.",
          "Receives normalized status responses decoupled from partner formats.",
        ],
      },
      {
        id: "gateway",
        title: "API Layer",
        protocol: "REST API",
        role: "Handles authentication, request validation, and response shaping.",
        notes: [
          "Centralizes schema validation before calling internal services.",
          "Returns consistent error structures to frontend and mobile consumers.",
        ],
      },
      {
        id: "core-service",
        title: "Core Transaction Service",
        protocol: "gRPC",
        role: "Coordinates internal service calls, state transitions, and persistence.",
        notes: [
          "Uses strongly typed contracts for internal service-to-service calls.",
          "Records transaction status history in a relational database.",
        ],
      },
      {
        id: "adapter",
        title: "Partner Adapter Layer",
        protocol: "HTTPS / Webhook",
        role: "Translates internal payloads to external remittance provider APIs.",
        notes: [
          "Isolates third-party request/response quirks behind a clean interface.",
          "Verifies and maps callback updates back to internal statuses.",
        ],
      },
    ],
  },
  {
    id: "loan-services",
    label: "Loan Services Flow",
    protocolSummary: "REST + Internal Services",
    description:
      "Conceptual backend flow for managing loan applications, document/status checks, and service integrations in a modular architecture.",
    disclaimer: "Conceptual reference pattern (anonymized, non-proprietary).",
    contracts: {
      rest: {
        label: "POST /v1/loans/applications",
        snippet: `{
  "applicationId": "loan_01J9Y...",
  "productCode": "PERSONAL_TERM",
  "requestedAmount": 50000,
  "status": "UNDER_REVIEW"
}`,
      },
      grpc: {
        label: "loans.v1.ApplicationService",
        snippet: `service ApplicationService {
  rpc SubmitApplication (ApplicationRequest) returns (ApplicationReply);
}

message ApplicationRequest {
  string applicant_id = 1;
  string product_code = 2;
  int64 requested_amount = 3;
}`,
      },
    },
    nodes: [
      {
        id: "portal",
        title: "Frontend Portal",
        protocol: "HTTPS / JSON",
        role: "Guides users through application submission and status tracking.",
        notes: [
          "Provides clear step-based feedback from API validation errors.",
          "Keeps business rules on the server instead of duplicating in the UI.",
        ],
      },
      {
        id: "loan-api",
        title: "Loan API Service",
        protocol: "REST API",
        role: "Exposes endpoints for applications, inquiries, and lifecycle updates.",
        notes: [
          "Validates payloads and enforces authorized access per action.",
          "Delegates specialized tasks to focused backend modules.",
        ],
      },
      {
        id: "workflow",
        title: "Domain & Integration Layer",
        protocol: "gRPC / REST",
        role: "Connects verification, notification, and core record updates.",
        notes: [
          "Separates domain logic from external integration code.",
          "Structured for API contract testing via tools like Postman.",
        ],
      },
      {
        id: "storage",
        title: "Relational Database",
        protocol: "SQL",
        role: "Persists structured application records and audit-friendly status logs.",
        notes: [
          "Normalized tables support reliable reporting and lookup queries.",
          "Indexed foreign keys and status columns keep reads responsive.",
        ],
      },
    ],
  },
];
