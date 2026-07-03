export const coreModules = [
  "tenancy",
  "organizations",
  "identity-access",
  "customers",
  "projects",
  "measurements",
  "quotes",
  "production",
  "configurable-products",
  "rule-engine",
  "workflow",
  "documents",
  "notifications",
] as const;

export type CoreModule = (typeof coreModules)[number];

export * from "./domain/tenancy";
export * from "./domain/organizations";
export * from "./domain/identity-access";
export * from "./domain/customers";
export * from "./domain/measurements";
export * from "./domain/quotes";
export * from "./domain/production";
export * from "./domain/configurable-products";
export * from "./domain/rule-engine";
export * from "./domain/industry-template";
export * from "./domain/workflow";
export * from "./domain/projects";
export * from "./application/rule-engine/evaluate-rule-set";
export * from "./infrastructure/seeds/industry-templates";
