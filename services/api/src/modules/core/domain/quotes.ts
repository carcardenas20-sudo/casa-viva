import {
  Entity,
  type EntityId,
  type Money,
  type OrganizationScoped,
} from "@casa-viva/shared";

export type QuoteStatus = "open" | "archived";

export type QuoteVersionStatus =
  | "draft"
  | "sent"
  | "negotiation"
  | "approved"
  | "rejected"
  | "expired"
  | "cancelled";

export type QuoteAdjustmentType = "discount" | "surcharge" | "tax" | "fee";

export type QuoteApprovalType = "commercial" | "technical" | "financial";

export type QuoteApprovalStatus =
  | "requested"
  | "approved"
  | "rejected"
  | "cancelled";

export type QuoteProps = OrganizationScoped & {
  projectId: EntityId;
  code: string;
  status: QuoteStatus;
  activeVersionId?: EntityId;
};

export class Quote extends Entity<QuoteProps> {
  static create(id: EntityId, props: QuoteProps): Quote {
    return new Quote(id, props);
  }

  get isOpen(): boolean {
    return this.props.status === "open";
  }
}

export type QuoteItem = {
  productTypeId: EntityId;
  productConfigurationId: EntityId;
  calculationRunId?: EntityId;
  openingCode?: string;
  description: string;
  quantity: number;
  unitPrice: Money;
  subtotal: Money;
};

export type QuoteAdjustment = {
  type: QuoteAdjustmentType;
  label: string;
  amount: Money;
  approvedByUserId?: EntityId;
};

export type QuoteApproval = {
  type: QuoteApprovalType;
  status: QuoteApprovalStatus;
  requestedByUserId: EntityId;
  decidedByUserId?: EntityId;
  decidedAt?: Date;
  notes?: string;
};

export type QuoteSnapshot = {
  customer: Record<string, unknown>;
  issuer: Record<string, unknown>;
  items: QuoteItem[];
  adjustments: QuoteAdjustment[];
  totals: QuoteTotals;
  terms: Record<string, unknown>;
  capturedAt: Date;
};

export type QuoteTotals = {
  subtotal: Money;
  discounts: Money;
  taxes: Money;
  total: Money;
};

export type QuoteVersionProps = OrganizationScoped & {
  quoteId: EntityId;
  version: number;
  status: QuoteVersionStatus;
  validUntil?: Date;
  priceListVersionId?: EntityId;
  paymentTermId?: EntityId;
  measurementSetId?: EntityId;
  items: QuoteItem[];
  adjustments: QuoteAdjustment[];
  approvals: QuoteApproval[];
  totals: QuoteTotals;
  snapshot?: QuoteSnapshot;
};

export class QuoteVersion extends Entity<QuoteVersionProps> {
  static create(id: EntityId, props: QuoteVersionProps): QuoteVersion {
    return new QuoteVersion(id, props);
  }

  get isApproved(): boolean {
    return this.props.status === "approved";
  }

  get isExpired(): boolean {
    return (
      this.props.status === "expired" ||
      Boolean(this.props.validUntil && this.props.validUntil < new Date())
    );
  }

  get requiresSnapshot(): boolean {
    return ["sent", "approved"].includes(this.props.status);
  }

  get canCreateProductionOrder(): boolean {
    return (
      this.isApproved &&
      Boolean(this.props.measurementSetId) &&
      Boolean(this.props.snapshot)
    );
  }
}
