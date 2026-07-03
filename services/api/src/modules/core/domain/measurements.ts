import {
  Entity,
  type Address,
  type Dimension,
  type EntityId,
  type OrganizationScoped,
} from "@casa-viva/shared";

export type SiteVisitPurpose = "commercial" | "technical" | "installation";

export type SiteVisitStatus =
  | "scheduled"
  | "completed"
  | "cancelled"
  | "no-show";

export type MeasurementSetStatus =
  | "preliminary"
  | "taken"
  | "in-review"
  | "approved"
  | "rejected";

export type MeasurementKind =
  | "width"
  | "height"
  | "depth"
  | "installation-height";

export type TechnicalEvidenceType = "photo" | "video" | "note" | "file";

export type MeasurementApprovalStatus =
  | "requested"
  | "approved"
  | "rejected";

export type SiteVisitProps = OrganizationScoped & {
  projectId: EntityId;
  purpose: SiteVisitPurpose;
  status: SiteVisitStatus;
  scheduledAt: Date;
  assignedUserId?: EntityId;
  address?: Address;
  notes?: string;
};

export class SiteVisit extends Entity<SiteVisitProps> {
  static create(id: EntityId, props: SiteVisitProps): SiteVisit {
    return new SiteVisit(id, props);
  }

  get isClosed(): boolean {
    return ["completed", "cancelled", "no-show"].includes(this.props.status);
  }
}

export type MeasurementValue = {
  kind: MeasurementKind;
  value: Dimension;
  notes?: string;
};

export type TechnicalEvidence = {
  type: TechnicalEvidenceType;
  label: string;
  assetId?: EntityId;
  notes?: string;
};

export type Opening = {
  code: string;
  label: string;
  installationType?: "inside-mount" | "outside-mount" | "ceiling" | "wall";
  measurements: MeasurementValue[];
  evidence: TechnicalEvidence[];
  notes?: string;
};

export type Room = {
  code: string;
  label: string;
  openings: Opening[];
};

export type MeasurementApproval = {
  status: MeasurementApprovalStatus;
  requestedByUserId: EntityId;
  decidedByUserId?: EntityId;
  decidedAt?: Date;
  notes?: string;
};

export type MeasurementSetProps = OrganizationScoped & {
  projectId: EntityId;
  version: number;
  status: MeasurementSetStatus;
  sourceVisitId?: EntityId;
  rooms: Room[];
  approvals: MeasurementApproval[];
};

export class MeasurementSet extends Entity<MeasurementSetProps> {
  static create(id: EntityId, props: MeasurementSetProps): MeasurementSet {
    return new MeasurementSet(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get commercialOrganizationId(): EntityId {
    return this.props.commercialOrganizationId;
  }

  get isApproved(): boolean {
    return this.props.status === "approved";
  }

  get openingCount(): number {
    return this.props.rooms.reduce(
      (total, room) => total + room.openings.length,
      0,
    );
  }
}
