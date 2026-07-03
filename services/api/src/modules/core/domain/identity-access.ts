import {
  Entity,
  type EntityId,
  type OrganizationScoped,
  type TenantScoped,
} from "@casa-viva/shared";

export type UserStatus = "invited" | "active" | "suspended" | "archived";

export type PermissionScope =
  | "platform"
  | "tenant"
  | "commercial-organization"
  | "own-records";

export type Permission = {
  code: string;
  description?: string;
  scope: PermissionScope;
  sensitive: boolean;
};

export type RoleProps = TenantScoped & {
  code: string;
  name: string;
  description?: string;
  permissions: Permission[];
  system: boolean;
  status: "draft" | "active" | "archived";
};

export class Role extends Entity<RoleProps> {
  static create(id: EntityId, props: RoleProps): Role {
    return new Role(id, props);
  }

  get isAssignable(): boolean {
    return this.props.status === "active";
  }

  grants(permissionCode: string): boolean {
    return this.props.permissions.some(
      (permission) => permission.code === permissionCode,
    );
  }
}

export type UserMembership = OrganizationScoped & {
  roleIds: EntityId[];
  default: boolean;
};

export type UserProps = TenantScoped & {
  email: string;
  displayName: string;
  status: UserStatus;
  memberships: UserMembership[];
  platformRoleIds: EntityId[];
};

export class User extends Entity<UserProps> {
  static create(id: EntityId, props: UserProps): User {
    return new User(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get canLogin(): boolean {
    return this.props.status === "active";
  }

  belongsToOrganization(commercialOrganizationId: EntityId): boolean {
    return this.props.memberships.some(
      (membership) =>
        membership.commercialOrganizationId === commercialOrganizationId,
    );
  }

  roleIdsFor(commercialOrganizationId: EntityId): EntityId[] {
    return (
      this.props.memberships.find(
        (membership) =>
          membership.commercialOrganizationId === commercialOrganizationId,
      )?.roleIds ?? []
    );
  }
}
