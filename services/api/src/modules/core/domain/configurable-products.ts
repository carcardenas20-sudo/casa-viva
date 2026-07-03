import {
  Entity,
  type EntityId,
  type Money,
  type TenantScoped,
} from "@casa-viva/shared";

export type AttributeDataType =
  | "text"
  | "number"
  | "boolean"
  | "measurement"
  | "money"
  | "date"
  | "option"
  | "multi-option"
  | "file";

export type ProductAttributeDefinition = {
  code: string;
  label: string;
  dataType: AttributeDataType;
  required: boolean;
  unit?: string;
  options?: ProductOption[];
};

export type ProductOption = {
  code: string;
  label: string;
  priceDelta?: Money;
};

export type ProductComponentRequirement = {
  componentCode: string;
  quantityExpression: string;
  required: boolean;
};

export type ProductTypeProps = TenantScoped & {
  industryCode: string;
  code: string;
  name: string;
  description?: string;
  attributes: ProductAttributeDefinition[];
  componentRequirements: ProductComponentRequirement[];
  status: "draft" | "published" | "archived";
};

export class ProductType extends Entity<ProductTypeProps> {
  static create(id: EntityId, props: ProductTypeProps): ProductType {
    return new ProductType(id, props);
  }

  get isPublished(): boolean {
    return this.props.status === "published";
  }

  get requiredAttributes(): ProductAttributeDefinition[] {
    return this.props.attributes.filter((attribute) => attribute.required);
  }
}

export type ProductConfigurationValue =
  | string
  | number
  | boolean
  | string[]
  | Money
  | null;

export type ProductConfigurationProps = TenantScoped & {
  productTypeId: EntityId;
  values: Record<string, ProductConfigurationValue>;
};

export class ProductConfiguration extends Entity<ProductConfigurationProps> {
  static create(
    id: EntityId,
    props: ProductConfigurationProps,
  ): ProductConfiguration {
    return new ProductConfiguration(id, props);
  }

  valueOf(attributeCode: string): ProductConfigurationValue | undefined {
    return this.props.values[attributeCode];
  }
}
