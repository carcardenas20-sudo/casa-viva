import {
  Entity,
  type Dimension,
  type EntityId,
  type OrganizationScoped,
} from "@casa-viva/shared";

export type ProductionOrderStatus =
  | "draft"
  | "planned"
  | "released"
  | "in-progress"
  | "quality-check"
  | "completed"
  | "cancelled"
  | "blocked";

export type ProductionItemStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "rework"
  | "cancelled";

export type ProductionPriority = "low" | "normal" | "high" | "urgent";

export type WorkOrderStatus =
  | "pending"
  | "in-progress"
  | "paused"
  | "completed"
  | "cancelled";

export type ProductionTaskStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "blocked"
  | "cancelled";

export type QualityCheckStatus = "pending" | "passed" | "failed";

export type ProductionIncidentSeverity = "low" | "medium" | "high" | "critical";

export type BillOfMaterialsLineType =
  | "material"
  | "component"
  | "accessory"
  | "motor"
  | "service";

export type BillOfMaterialsLine = {
  type: BillOfMaterialsLineType;
  itemCode: string;
  description: string;
  quantity: number;
  unit: string;
  wasteFactor?: number;
};

export type BillOfMaterials = {
  lines: BillOfMaterialsLine[];
  generatedFromFormulaVersionId?: EntityId;
};

export type ProductionItem = {
  quoteItemId?: EntityId;
  productTypeId: EntityId;
  productConfigurationId?: EntityId;
  openingCode?: string;
  description: string;
  quantity: number;
  dimensions?: Record<string, Dimension>;
  status: ProductionItemStatus;
  billOfMaterials?: BillOfMaterials;
};

export type ProductionTask = {
  code: string;
  label: string;
  status: ProductionTaskStatus;
  assignedUserId?: EntityId;
  startedAt?: Date;
  completedAt?: Date;
  notes?: string;
};

export type WorkOrder = {
  code: string;
  label: string;
  status: WorkOrderStatus;
  station?: string;
  assignedUserId?: EntityId;
  tasks: ProductionTask[];
};

export type QualityCheck = {
  status: QualityCheckStatus;
  checkedByUserId?: EntityId;
  productionItemIndex?: number;
  checkedAt?: Date;
  checklist: Record<string, boolean>;
  notes?: string;
};

export type ProductionIncident = {
  severity: ProductionIncidentSeverity;
  title: string;
  description?: string;
  productionItemIndex?: number;
  reportedByUserId?: EntityId;
  reportedAt: Date;
  resolvedAt?: Date;
};

export type ProductionOrderProps = OrganizationScoped & {
  projectId: EntityId;
  quoteVersionId: EntityId;
  measurementSetId: EntityId;
  code: string;
  status: ProductionOrderStatus;
  priority: ProductionPriority;
  promisedAt?: Date;
  releasedAt?: Date;
  completedAt?: Date;
  items: ProductionItem[];
  workOrders: WorkOrder[];
  qualityChecks: QualityCheck[];
  incidents: ProductionIncident[];
};

export class ProductionOrder extends Entity<ProductionOrderProps> {
  static create(
    id: EntityId,
    props: ProductionOrderProps,
  ): ProductionOrder {
    return new ProductionOrder(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get commercialOrganizationId(): EntityId {
    return this.props.commercialOrganizationId;
  }

  get isOpen(): boolean {
    return !["completed", "cancelled"].includes(this.props.status);
  }

  get canRelease(): boolean {
    return (
      this.props.status === "planned" &&
      this.props.items.length > 0 &&
      this.props.items.every((item) => Boolean(item.billOfMaterials))
    );
  }

  get hasBlockingIncidents(): boolean {
    return this.props.incidents.some(
      (incident) =>
        !incident.resolvedAt &&
        ["high", "critical"].includes(incident.severity),
    );
  }
}
