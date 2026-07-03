import { fail, ok, type Result } from "@casa-viva/shared";
import type {
  RuleCondition,
  RuleExpression,
  RuleFormula,
  RuleSet,
} from "../../domain/rule-engine";

export type RuleValue = string | number | boolean | null;

export type RuleEvaluationContext = Record<string, RuleValue>;

export type RuleEvaluationIssue = {
  message: string;
  condition: RuleCondition;
};

export type RuleEvaluationOutput = {
  valid: boolean;
  issues: RuleEvaluationIssue[];
  outputs: Record<string, RuleValue>;
};

export class EvaluateRuleSetUseCase {
  execute(
    ruleSet: RuleSet,
    context: RuleEvaluationContext,
  ): Result<RuleEvaluationOutput> {
    if (!ruleSet.isExecutable) {
      return fail(`Rule set ${ruleSet.toObject().code} is not published.`);
    }

    const ruleSetData = ruleSet.toObject();
    const issues = ruleSetData.conditions
      .filter((condition) => !toBoolean(evaluate(condition.expression, context)))
      .map((condition) => ({
        condition,
        message: condition.message ?? "Condition failed.",
      }));

    const outputs = ruleSetData.formulas.reduce<Record<string, RuleValue>>(
      (accumulator, formula) => ({
        ...accumulator,
        [formula.output]: evaluateFormula(formula, {
          ...context,
          ...accumulator,
        }),
      }),
      {},
    );

    return ok({
      valid: issues.length === 0,
      issues,
      outputs,
    });
  }
}

const evaluateFormula = (
  formula: RuleFormula,
  context: RuleEvaluationContext,
): RuleValue => evaluate(formula.expression, context);

const evaluate = (
  expression: RuleExpression,
  context: RuleEvaluationContext,
): RuleValue => {
  switch (expression.kind) {
    case "literal":
      return expression.value;
    case "variable":
      return context[expression.code] ?? null;
    case "not":
      return !toBoolean(evaluate(expression.value, context));
    case "binary":
      return evaluateBinary(expression, context);
  }
};

const evaluateBinary = (
  expression: Extract<RuleExpression, { kind: "binary" }>,
  context: RuleEvaluationContext,
): RuleValue => {
  const left = evaluate(expression.left, context);
  const right = evaluate(expression.right, context);

  switch (expression.operator) {
    case "add":
      return toNumber(left) + toNumber(right);
    case "subtract":
      return toNumber(left) - toNumber(right);
    case "multiply":
      return toNumber(left) * toNumber(right);
    case "divide":
      return toNumber(right) === 0 ? null : toNumber(left) / toNumber(right);
    case "equals":
      return left === right;
    case "not-equals":
      return left !== right;
    case "greater-than":
      return toNumber(left) > toNumber(right);
    case "greater-or-equal":
      return toNumber(left) >= toNumber(right);
    case "less-than":
      return toNumber(left) < toNumber(right);
    case "less-or-equal":
      return toNumber(left) <= toNumber(right);
    case "and":
      return toBoolean(left) && toBoolean(right);
    case "or":
      return toBoolean(left) || toBoolean(right);
  }
};

const toNumber = (value: RuleValue): number => {
  if (typeof value === "number") {
    return value;
  }

  if (typeof value === "string" && value.trim() !== "") {
    return Number(value);
  }

  return 0;
};

const toBoolean = (value: RuleValue): boolean => {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "number") {
    return value !== 0;
  }

  if (typeof value === "string") {
    return value.length > 0;
  }

  return false;
};
