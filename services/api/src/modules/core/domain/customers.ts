import {
  Entity,
  type Address,
  type EntityId,
  type OrganizationScoped,
} from "@casa-viva/shared";

export type CustomerType = "person" | "company";

export type CustomerStatus = "prospect" | "active" | "inactive" | "blocked";

export type CustomerContactMethod = "email" | "phone" | "whatsapp";

export type CustomerContact = {
  name: string;
  role?: string;
  email?: string;
  phone?: string;
  preferredMethod?: CustomerContactMethod;
};

export type CustomerProps = OrganizationScoped & {
  type: CustomerType;
  displayName: string;
  legalName?: string;
  taxId?: string;
  status: CustomerStatus;
  contacts: CustomerContact[];
  billingAddress?: Address;
  siteAddresses: Address[];
  ownerUserId?: EntityId;
};

export class Customer extends Entity<CustomerProps> {
  static create(id: EntityId, props: CustomerProps): Customer {
    return new Customer(id, props);
  }

  get tenantId(): EntityId {
    return this.props.tenantId;
  }

  get commercialOrganizationId(): EntityId {
    return this.props.commercialOrganizationId;
  }

  get canStartProject(): boolean {
    return ["prospect", "active"].includes(this.props.status);
  }

  get primaryContact(): CustomerContact | undefined {
    return this.props.contacts[0];
  }
}
