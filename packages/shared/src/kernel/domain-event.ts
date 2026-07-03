import type { EntityId } from "./entity";

export type DomainEventMetadata = {
  tenantId?: EntityId;
  commercialOrganizationId?: EntityId;
  userId?: EntityId;
  occurredAt: Date;
};

export type DomainEvent<Payload extends object = object> = {
  name: string;
  version: number;
  payload: Payload;
  metadata: DomainEventMetadata;
};
