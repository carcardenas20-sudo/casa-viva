import { Entity, type EntityId, type TenantScoped } from "@casa-viva/shared";
import type { ProductAttributeDefinition } from "./configurable-products";

export type IndustryTemplateProps = TenantScoped & {
  code: string;
  name: string;
  description: string;
  productTypes: IndustryProductTypeTemplate[];
  workflows: string[];
  status: "draft" | "published" | "archived";
};

export type IndustryProductTypeTemplate = {
  code: string;
  name: string;
  attributes: ProductAttributeDefinition[];
  defaultRuleSetCodes: string[];
};

export class IndustryTemplate extends Entity<IndustryTemplateProps> {
  static create(id: EntityId, props: IndustryTemplateProps): IndustryTemplate {
    return new IndustryTemplate(id, props);
  }

  get isPublished(): boolean {
    return this.props.status === "published";
  }
}
