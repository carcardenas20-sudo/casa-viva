import {
  Entity,
  type EntityId,
  type OrganizationScoped,
  type TenantScoped,
} from "@casa-viva/shared";

export type RulePurpose =
  | "validation"
  | "pricing"
  | "margin"
  | "commission"
  | "tax"
  | "lead-time"
  | "bom";

export type RuleVariable = {
  code: string;
  label: string;
  dataType: "number" | "text" | "boolean" | "date" | "money" | "measurement";
  source: "input" | "catalog" | "computed" | "context";
};

export type RuleExpression =
  | { kind: "literal"; value: string | number | boolean | null }
  | { kind: "variable"; code: string }
  | {
      kind: "binary";
      operator:
        | "add"
        | "subtract"
        | "multiply"
        | "divide"
        | "equals"
        | "not-equals"
        | "greater-than"
        | "greater-or-equal"
        | "less-than"
        | "less-or-equal"
        | "and"
        | "or";
      left: RuleExpression;
      right: RuleExpression;
    }
  | { kind: "not"; value: RuleExpression };

export type RuleCondition = {
  expression: RuleExpression;
  message?: string;
};

export type RuleFormula = {
  code: string;
  expression: RuleExpression;
  output: string;
};

export type RuleSetProps = TenantScoped & {
  code: string;
  name: string;
  purpose: RulePurpose;
  version: number;
  variables: RuleVariable[];
  conditions: RuleCondition[];
  formulas: RuleFormula[];
  status: "draft" | "published" | "archived";
};

export class RuleSet extends Entity<RuleSetProps> {
  static create(id: EntityId, props: RuleSetProps): RuleSet {
    return new RuleSet(id, props);
  }

  get isExecutable(): boolean {
    return this.props.status === "published";
  }
}

export type PriceListProps = OrganizationScoped & {
  code: string;
  name: string;
  currency: string;
  status: "draft" | "published" | "archived";
  validFrom: Date;
  validTo?: Date;
};

export class PriceList extends Entity<PriceListProps> {
  static create(id: EntityId, props: PriceListProps): PriceList {
    return new PriceList(id, props);
  }

  isValidAt(date: Date): boolean {
    const startsBefore = this.props.validFrom <= date;
    const endsAfter = !this.props.validTo || this.props.validTo >= date;
    return this.props.status === "published" && startsBefore && endsAfter;
  }
}
