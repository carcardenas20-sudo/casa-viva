import { Entity, type EntityId, type TenantScoped } from "@casa-viva/shared";

export type CommercialOrganizationType =
  | "manufacturer-direct"
  | "distributor"
  | "branch"
  | "partner";

export type CommercialOrganizationStatus =
  | "active"
  | "inactive"
  | "suspended";

export type CommercialOrganizationProps = TenantScoped & {
  type: CommercialOrganizationType;
  name: string;
  status: CommercialOrganizationStatus;
  parentOrganizationId?: EntityId;
};

export class CommercialOrganization extends Entity<CommercialOrganizationProps> {
  static create(
    id: EntityId,
    props: CommercialOrganizationProps,
  ): CommercialOrganization {
    return new CommercialOrganization(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get canSell(): boolean {
    return this.props.status === "active";
  }
}
