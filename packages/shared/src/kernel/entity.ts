export type EntityId = string;

export type TenantScoped = {
  tenantId: EntityId;
};

export type OrganizationScoped = TenantScoped & {
  commercialOrganizationId: EntityId;
};

export type AuditStamp = {
  createdAt: Date;
  updatedAt: Date;
  createdBy?: EntityId;
  updatedBy?: EntityId;
};

export abstract class Entity<Props extends object> {
  protected constructor(
    public readonly id: EntityId,
    protected readonly props: Props,
  ) {}

  toObject(): Readonly<Props & { id: EntityId }> {
    return Object.freeze({
      id: this.id,
      ...this.props,
    });
  }
}
