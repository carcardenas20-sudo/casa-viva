import {
  Entity,
  type EntityId,
  type OrganizationScoped,
} from "@casa-viva/shared";

export type ProjectStatus =
  | "lead"
  | "requirements"
  | "quoted"
  | "approved"
  | "in-production"
  | "ready-to-deliver"
  | "installed"
  | "closed"
  | "lost"
  | "cancelled";

export type ProjectProps = OrganizationScoped & {
  customerId: EntityId;
  name: string;
  status: ProjectStatus;
  responsibleUserId?: EntityId;
  expectedCloseDate?: Date;
};

export class Project extends Entity<ProjectProps> {
  static create(id: EntityId, props: ProjectProps): Project {
    return new Project(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get commercialOrganizationId(): EntityId {
    return this.props.commercialOrganizationId;
  }

  get isOpen(): boolean {
    return !["closed", "lost", "cancelled"].includes(this.props.status);
  }
}
