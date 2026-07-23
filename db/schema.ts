import {
  bigint,
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const jobStatus = pgEnum("job_status", [
  "queued",
  "processing",
  "completed",
  "failed",
  "cancelled",
]);

export const ledgerType = pgEnum("credit_transaction_type", [
  "grant",
  "purchase",
  "reservation",
  "capture",
  "refund",
  "adjustment",
]);

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull(),
  plan: text("plan").notNull().default("free"),
  creditBalanceCache: integer("credit_balance_cache").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const jobs = pgTable(
  "jobs",
  {
    id: uuid("id").primaryKey(),
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }),
    anonymousKey: text("anonymous_key"),
    idempotencyKey: text("idempotency_key").notNull(),
    tool: text("tool").notNull(),
    provider: text("provider").notNull(),
    model: text("model").notNull(),
    status: jobStatus("status").notNull().default("queued"),
    inputKey: text("input_key"),
    outputKey: text("output_key"),
    input: jsonb("input").notNull().default({}),
    result: jsonb("result"),
    reservedCredits: integer("reserved_credits").notNull().default(0),
    chargedCredits: integer("charged_credits").notNull().default(0),
    providerCostUsd: numeric("provider_cost_usd", { precision: 12, scale: 6 }),
    providerJobId: text("provider_job_id"),
    errorCode: text("error_code"),
    errorMessage: text("error_message"),
    correlationId: text("correlation_id").notNull(),
    startedAt: timestamp("started_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("jobs_user_idempotency_idx").on(table.userId, table.idempotencyKey),
    index("jobs_user_created_idx").on(table.userId, table.createdAt),
    index("jobs_status_idx").on(table.status),
  ],
);

export const creditTransactions = pgTable(
  "credit_transactions",
  {
    id: uuid("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    jobId: uuid("job_id").references(() => jobs.id, { onDelete: "set null" }),
    idempotencyKey: text("idempotency_key").notNull(),
    amount: integer("amount").notNull(),
    type: ledgerType("type").notNull(),
    description: text("description").notNull(),
    balanceAfter: integer("balance_after").notNull(),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("credit_transactions_idempotency_idx").on(
      table.userId,
      table.idempotencyKey,
    ),
    index("credit_transactions_user_created_idx").on(table.userId, table.createdAt),
  ],
);

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    providerOrderId: text("provider_order_id").notNull(),
    providerPaymentId: text("provider_payment_id"),
    amountPaise: integer("amount_paise").notNull(),
    currency: text("currency").notNull().default("INR"),
    status: text("status").notNull().default("created"),
    creditsAdded: integer("credits_added").notNull(),
    verified: boolean("verified").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    fulfilledAt: timestamp("fulfilled_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("payments_provider_order_idx").on(table.providerOrderId),
    uniqueIndex("payments_provider_payment_idx").on(table.providerPaymentId),
  ],
);

export const jobEvents = pgTable(
  "job_events",
  {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    status: jobStatus("status").notNull(),
    detail: jsonb("detail").notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("job_events_job_created_idx").on(table.jobId, table.createdAt)],
);

export const modelConfigs = pgTable("model_configs", {
  id: uuid("id").primaryKey(),
  tool: text("tool").notNull(),
  provider: text("provider").notNull(),
  modelId: text("model_id").notNull(),
  qualityTier: text("quality_tier").notNull(),
  creditCost: integer("credit_cost").notNull(),
  estimatedCostFormula: jsonb("estimated_cost_formula").notNull().default({}),
  enabled: boolean("enabled").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const usageLimits = pgTable("usage_limits", {
  scope: text("scope").primaryKey(),
  anonymousDailyLimit: integer("anonymous_daily_limit").notNull().default(1),
  userDailyLimit: integer("user_daily_limit").notNull().default(20),
  maxFileSizeBytes: integer("max_file_size_bytes").notNull(),
  globalDailyBudgetUsd: numeric("global_daily_budget_usd", {
    precision: 12,
    scale: 2,
  }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
