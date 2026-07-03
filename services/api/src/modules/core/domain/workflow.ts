import { Entity, type EntityId, type TenantScoped } from "@casa-viva/shared";

export type WorkflowState = {
  code: string;
  label: string;
  terminal: boolean;
};

export type WorkflowTransition = {
  from: string;
  to: string;
  action: string;
  requiredPermission?: string;
  requiredApproval?: boolean;
};

export type WorkflowDefinitionProps = TenantScoped & {
  code: string;
  name: string;
  appliesTo: "project" | "quote" | "production-order" | "installation-order";
  states: WorkflowState[];
  transitions: WorkflowTransition[];
  status: "draft" | "published" | "archived";
};

export class WorkflowDefinition extends Entity<WorkflowDefinitionProps> {
  static create(
    id: EntityId,
    props: WorkflowDefinitionProps,
  ): WorkflowDefinition {
    return new WorkflowDefinition(id, props);
  }

  canTransition(from: string, to: string): boolean {
    return this.props.transitions.some(
      (transition) => transition.from === from && transition.to === to,
    );
  }
}
