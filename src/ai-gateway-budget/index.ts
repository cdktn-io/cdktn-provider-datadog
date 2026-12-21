/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayBudgetConfig extends cdktn.TerraformMetaArguments {
  /**
  * Whether a change to `capacity_microcents` also applies to the current period. When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#apply_to_current_period AiGatewayBudget#apply_to_current_period}
  */
  readonly applyToCurrentPeriod?: boolean | cdktn.IResolvable;
  /**
  * Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#capacity_microcents AiGatewayBudget#capacity_microcents}
  */
  readonly capacityMicrocents: number;
  /**
  * Whether the budget is active. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#enabled AiGatewayBudget#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#enforcement AiGatewayBudget#enforcement}
  */
  readonly enforcement: string;
  /**
  * Name of the budget. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#name AiGatewayBudget#name}
  */
  readonly name: string;
  /**
  * Dimension rules that make this budget a template budget. Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#selector AiGatewayBudget#selector}
  */
  readonly selector?: AiGatewayBudgetSelector[] | cdktn.IResolvable;
  /**
  * Scope tags, such as `provider`, `model`, or `ml_app`. A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#tags AiGatewayBudget#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * UUID of a Datadog Team. When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#team_id AiGatewayBudget#team_id}
  */
  readonly teamId?: string;
  /**
  * UUID of a Datadog user. When set, only this user's requests count toward the budget. Changing it replaces the budget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#user_id AiGatewayBudget#user_id}
  */
  readonly userId?: string;
  /**
  * Fraction of capacity that triggers a warning from the budget's monitor. Must be greater than 0 and at most 1. Defaults to `0.9`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#warning_threshold AiGatewayBudget#warning_threshold}
  */
  readonly warningThreshold?: number;
  /**
  * UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#window_policy AiGatewayBudget#window_policy}
  */
  readonly windowPolicy: string;
}
export interface AiGatewayBudgetSelector {
  /**
  * Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#dim AiGatewayBudget#dim}
  */
  readonly dim: string;
  /**
  * Whether each matched value gets its own budget instance. When `false`, spend is pooled across all matched values. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#per_value AiGatewayBudget#per_value}
  */
  readonly perValue?: boolean | cdktn.IResolvable;
  /**
  * Values the dimension must have. Omit to match any value, including requests that don't have the dimension.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#values AiGatewayBudget#values}
  */
  readonly values?: string[];
}

export function aiGatewayBudgetSelectorToTerraform(struct?: AiGatewayBudgetSelector | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dim: cdktn.stringToTerraform(struct!.dim),
    per_value: cdktn.booleanToTerraform(struct!.perValue),
    values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.values),
  }
}


export function aiGatewayBudgetSelectorToHclTerraform(struct?: AiGatewayBudgetSelector | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dim: {
      value: cdktn.stringToHclTerraform(struct!.dim),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    per_value: {
      value: cdktn.booleanToHclTerraform(struct!.perValue),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.values),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiGatewayBudgetSelectorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): AiGatewayBudgetSelector | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dim !== undefined) {
      hasAnyValues = true;
      internalValueResult.dim = this._dim;
    }
    if (this._perValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.perValue = this._perValue;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiGatewayBudgetSelector | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._dim = undefined;
      this._perValue = undefined;
      this._values = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._dim = value.dim;
      this._perValue = value.perValue;
      this._values = value.values;
    }
  }

  // dim - computed: false, optional: false, required: true
  private _dim?: string; 
  public get dim() {
    return this.getStringAttribute('dim');
  }
  public set dim(value: string) {
    this._dim = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dimInput() {
    return this._dim;
  }

  // per_value - computed: true, optional: true, required: false
  private _perValue?: boolean | cdktn.IResolvable; 
  public get perValue() {
    return this.getBooleanAttribute('per_value');
  }
  public set perValue(value: boolean | cdktn.IResolvable) {
    this._perValue = value;
  }
  public resetPerValue() {
    this._perValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get perValueInput() {
    return this._perValue;
  }

  // values - computed: false, optional: true, required: false
  private _values?: string[]; 
  public get values() {
    return cdktn.Fn.tolist(this.getListAttribute('values'));
  }
  public set values(value: string[]) {
    this._values = value;
  }
  public resetValues() {
    this._values = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}

export class AiGatewayBudgetSelectorList extends cdktn.ComplexList {
  public internalValue? : AiGatewayBudgetSelector[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): AiGatewayBudgetSelectorOutputReference {
    return new AiGatewayBudgetSelectorOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget datadog_ai_gateway_budget}
*/
export class AiGatewayBudget extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_budget";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayBudget to import
  * @param importFromId The id of the existing AiGatewayBudget that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayBudget to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_budget", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_budget datadog_ai_gateway_budget} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayBudgetConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayBudgetConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_budget',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.34.0',
        providerVersionConstraint: '~> 4.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._applyToCurrentPeriod = config.applyToCurrentPeriod;
    this._capacityMicrocents = config.capacityMicrocents;
    this._enabled = config.enabled;
    this._enforcement = config.enforcement;
    this._name = config.name;
    this._selector.internalValue = config.selector;
    this._tags = config.tags;
    this._teamId = config.teamId;
    this._userId = config.userId;
    this._warningThreshold = config.warningThreshold;
    this._windowPolicy = config.windowPolicy;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // apply_to_current_period - computed: true, optional: true, required: false
  private _applyToCurrentPeriod?: boolean | cdktn.IResolvable; 
  public get applyToCurrentPeriod() {
    return this.getBooleanAttribute('apply_to_current_period');
  }
  public set applyToCurrentPeriod(value: boolean | cdktn.IResolvable) {
    this._applyToCurrentPeriod = value;
  }
  public resetApplyToCurrentPeriod() {
    this._applyToCurrentPeriod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get applyToCurrentPeriodInput() {
    return this._applyToCurrentPeriod;
  }

  // capacity_microcents - computed: false, optional: false, required: true
  private _capacityMicrocents?: number; 
  public get capacityMicrocents() {
    return this.getNumberAttribute('capacity_microcents');
  }
  public set capacityMicrocents(value: number) {
    this._capacityMicrocents = value;
  }
  // Temporarily expose input value. Use with caution.
  public get capacityMicrocentsInput() {
    return this._capacityMicrocents;
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // enforcement - computed: false, optional: false, required: true
  private _enforcement?: string; 
  public get enforcement() {
    return this.getStringAttribute('enforcement');
  }
  public set enforcement(value: string) {
    this._enforcement = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enforcementInput() {
    return this._enforcement;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // monitor_id - computed: true, optional: false, required: false
  public get monitorId() {
    return this.getNumberAttribute('monitor_id');
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // selector - computed: false, optional: true, required: false
  private _selector = new AiGatewayBudgetSelectorList(this, "selector", true);
  public get selector() {
    return this._selector;
  }
  public putSelector(value: AiGatewayBudgetSelector[] | cdktn.IResolvable) {
    this._selector.internalValue = value;
  }
  public resetSelector() {
    this._selector.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get selectorInput() {
    return this._selector.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags?: { [key: string]: string }; 
  public get tags() {
    return this.getStringMapAttribute('tags');
  }
  public set tags(value: { [key: string]: string }) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }

  // team_id - computed: false, optional: true, required: false
  private _teamId?: string; 
  public get teamId() {
    return this.getStringAttribute('team_id');
  }
  public set teamId(value: string) {
    this._teamId = value;
  }
  public resetTeamId() {
    this._teamId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdInput() {
    return this._teamId;
  }

  // user_id - computed: false, optional: true, required: false
  private _userId?: string; 
  public get userId() {
    return this.getStringAttribute('user_id');
  }
  public set userId(value: string) {
    this._userId = value;
  }
  public resetUserId() {
    this._userId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userIdInput() {
    return this._userId;
  }

  // warning_threshold - computed: true, optional: true, required: false
  private _warningThreshold?: number; 
  public get warningThreshold() {
    return this.getNumberAttribute('warning_threshold');
  }
  public set warningThreshold(value: number) {
    this._warningThreshold = value;
  }
  public resetWarningThreshold() {
    this._warningThreshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get warningThresholdInput() {
    return this._warningThreshold;
  }

  // window_policy - computed: false, optional: false, required: true
  private _windowPolicy?: string; 
  public get windowPolicy() {
    return this.getStringAttribute('window_policy');
  }
  public set windowPolicy(value: string) {
    this._windowPolicy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get windowPolicyInput() {
    return this._windowPolicy;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      apply_to_current_period: cdktn.booleanToTerraform(this._applyToCurrentPeriod),
      capacity_microcents: cdktn.numberToTerraform(this._capacityMicrocents),
      enabled: cdktn.booleanToTerraform(this._enabled),
      enforcement: cdktn.stringToTerraform(this._enforcement),
      name: cdktn.stringToTerraform(this._name),
      selector: cdktn.listMapper(aiGatewayBudgetSelectorToTerraform, false)(this._selector.internalValue),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      team_id: cdktn.stringToTerraform(this._teamId),
      user_id: cdktn.stringToTerraform(this._userId),
      warning_threshold: cdktn.numberToTerraform(this._warningThreshold),
      window_policy: cdktn.stringToTerraform(this._windowPolicy),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      apply_to_current_period: {
        value: cdktn.booleanToHclTerraform(this._applyToCurrentPeriod),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      capacity_microcents: {
        value: cdktn.numberToHclTerraform(this._capacityMicrocents),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      enforcement: {
        value: cdktn.stringToHclTerraform(this._enforcement),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      selector: {
        value: cdktn.listMapperHcl(aiGatewayBudgetSelectorToHclTerraform, false)(this._selector.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "AiGatewayBudgetSelectorList",
      },
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      team_id: {
        value: cdktn.stringToHclTerraform(this._teamId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      user_id: {
        value: cdktn.stringToHclTerraform(this._userId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      warning_threshold: {
        value: cdktn.numberToHclTerraform(this._warningThreshold),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      window_policy: {
        value: cdktn.stringToHclTerraform(this._windowPolicy),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
