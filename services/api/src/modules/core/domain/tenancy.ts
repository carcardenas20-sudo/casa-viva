import { Entity, type EntityId } from "@casa-viva/shared";

export type TenantStatus = "draft" | "active" | "suspended" | "archived";

export type TenantProps = {
  legalName: string;
  tradeName: string;
  status: TenantStatus;
  baseCurrency: string;
  defaultLocale: string;
  timezone: string;
};

export class Tenant extends Entity<TenantProps> {
  static create(id: EntityId, props: TenantProps): Tenant {
    return new Tenant(id, props);
  }

  get status(): TenantStatus {
    return this.props.status;
  }

  get isActive(): boolean {
    return this.props.status === "active";
  }
}
