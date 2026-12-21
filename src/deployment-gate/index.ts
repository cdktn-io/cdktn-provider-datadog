/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DeploymentGateConfig extends cdktn.TerraformMetaArguments {
  /**
  * Enable Dry Run to test gate behavior without impacting deployments. The evaluation of a dry run gate always responds with a pass status, but the in-app result is the real status based on rules evaluation. This is particularly useful when performing an initial evaluation of the gate behavior without impacting the deployment pipeline.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#dry_run DeploymentGate#dry_run}
  */
  readonly dryRun?: boolean | cdktn.IResolvable;
  /**
  * The target environment (example: dev). Use `*` to apply this gate to all environments. A gate for all environments cannot coexist with environment-specific gates for the same service and identifier. Changing env replaces the gate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#env DeploymentGate#env}
  */
  readonly env: string;
  /**
  * Unique name for multiple gates on the same service/environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#identifier DeploymentGate#identifier}
  */
  readonly identifier?: string;
  /**
  * The service name (example: transaction-backend).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#service DeploymentGate#service}
  */
  readonly service: string;
  /**
  * rule block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#rule DeploymentGate#rule}
  */
  readonly rule?: DeploymentGateRule[] | cdktn.IResolvable;
}
export interface DeploymentGateRuleOptionsMonitorIds {
  /**
  * Exact group names to evaluate; an empty list evaluates all groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#groups DeploymentGate#groups}
  */
  readonly groups: string[];
  /**
  * The monitor's decimal ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#id DeploymentGate#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
}

export function deploymentGateRuleOptionsMonitorIdsToTerraform(struct?: DeploymentGateRuleOptionsMonitorIds | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.groups),
    id: cdktn.stringToTerraform(struct!.id),
  }
}


export function deploymentGateRuleOptionsMonitorIdsToHclTerraform(struct?: DeploymentGateRuleOptionsMonitorIds | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    groups: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.groups),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DeploymentGateRuleOptionsMonitorIdsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DeploymentGateRuleOptionsMonitorIds | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._groups !== undefined) {
      hasAnyValues = true;
      internalValueResult.groups = this._groups;
    }
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DeploymentGateRuleOptionsMonitorIds | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._groups = undefined;
      this._id = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._groups = value.groups;
      this._id = value.id;
    }
  }

  // groups - computed: false, optional: false, required: true
  private _groups?: string[]; 
  public get groups() {
    return this.getListAttribute('groups');
  }
  public set groups(value: string[]) {
    this._groups = value;
  }
  // Temporarily expose input value. Use with caution.
  public get groupsInput() {
    return this._groups;
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }
}

export class DeploymentGateRuleOptionsMonitorIdsList extends cdktn.ComplexList {
  public internalValue? : DeploymentGateRuleOptionsMonitorIds[] | cdktn.IResolvable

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
  public get(index: number): DeploymentGateRuleOptionsMonitorIdsOutputReference {
    return new DeploymentGateRuleOptionsMonitorIdsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DeploymentGateRuleOptions {
  /**
  * Resources to include in faulty deployment detection. Mutually exclusive with excluded_resources.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#allowed_resources DeploymentGate#allowed_resources}
  */
  readonly allowedResources?: string[];
  /**
  * The duration for the rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#duration DeploymentGate#duration}
  */
  readonly duration?: number;
  /**
  * Resources to exclude from faulty deployment detection. Mutually exclusive with allowed_resources.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#excluded_resources DeploymentGate#excluded_resources}
  */
  readonly excludedResources?: string[];
  /**
  * Fail if a matching monitor group is in NO DATA state (API default: true).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#fail_on_no_data DeploymentGate#fail_on_no_data}
  */
  readonly failOnNoData?: boolean | cdktn.IResolvable;
  /**
  * Fail if no monitor groups are found (API default: false).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#fail_on_no_groups_found DeploymentGate#fail_on_no_groups_found}
  */
  readonly failOnNoGroupsFound?: boolean | cdktn.IResolvable;
  /**
  * Specific monitors to evaluate. Mutually exclusive with query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#monitor_ids DeploymentGate#monitor_ids}
  */
  readonly monitorIds?: DeploymentGateRuleOptionsMonitorIds[] | cdktn.IResolvable;
  /**
  * A query that selects the monitors to evaluate. Mutually exclusive with monitor_ids.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#query DeploymentGate#query}
  */
  readonly query?: string;
  /**
  * Seconds to wait after deployment starts before evaluating monitors (API default: 0).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#warmup DeploymentGate#warmup}
  */
  readonly warmup?: number;
}

export function deploymentGateRuleOptionsToTerraform(struct?: DeploymentGateRuleOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allowed_resources: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedResources),
    duration: cdktn.numberToTerraform(struct!.duration),
    excluded_resources: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.excludedResources),
    fail_on_no_data: cdktn.booleanToTerraform(struct!.failOnNoData),
    fail_on_no_groups_found: cdktn.booleanToTerraform(struct!.failOnNoGroupsFound),
    monitor_ids: cdktn.listMapper(deploymentGateRuleOptionsMonitorIdsToTerraform, false)(struct!.monitorIds),
    query: cdktn.stringToTerraform(struct!.query),
    warmup: cdktn.numberToTerraform(struct!.warmup),
  }
}


export function deploymentGateRuleOptionsToHclTerraform(struct?: DeploymentGateRuleOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allowed_resources: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedResources),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    duration: {
      value: cdktn.numberToHclTerraform(struct!.duration),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    excluded_resources: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.excludedResources),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    fail_on_no_data: {
      value: cdktn.booleanToHclTerraform(struct!.failOnNoData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    fail_on_no_groups_found: {
      value: cdktn.booleanToHclTerraform(struct!.failOnNoGroupsFound),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    monitor_ids: {
      value: cdktn.listMapperHcl(deploymentGateRuleOptionsMonitorIdsToHclTerraform, false)(struct!.monitorIds),
      isBlock: true,
      type: "list",
      storageClassType: "DeploymentGateRuleOptionsMonitorIdsList",
    },
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    warmup: {
      value: cdktn.numberToHclTerraform(struct!.warmup),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DeploymentGateRuleOptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DeploymentGateRuleOptions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowedResources !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedResources = this._allowedResources;
    }
    if (this._duration !== undefined) {
      hasAnyValues = true;
      internalValueResult.duration = this._duration;
    }
    if (this._excludedResources !== undefined) {
      hasAnyValues = true;
      internalValueResult.excludedResources = this._excludedResources;
    }
    if (this._failOnNoData !== undefined) {
      hasAnyValues = true;
      internalValueResult.failOnNoData = this._failOnNoData;
    }
    if (this._failOnNoGroupsFound !== undefined) {
      hasAnyValues = true;
      internalValueResult.failOnNoGroupsFound = this._failOnNoGroupsFound;
    }
    if (this._monitorIds?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.monitorIds = this._monitorIds?.internalValue;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    if (this._warmup !== undefined) {
      hasAnyValues = true;
      internalValueResult.warmup = this._warmup;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DeploymentGateRuleOptions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowedResources = undefined;
      this._duration = undefined;
      this._excludedResources = undefined;
      this._failOnNoData = undefined;
      this._failOnNoGroupsFound = undefined;
      this._monitorIds.internalValue = undefined;
      this._query = undefined;
      this._warmup = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowedResources = value.allowedResources;
      this._duration = value.duration;
      this._excludedResources = value.excludedResources;
      this._failOnNoData = value.failOnNoData;
      this._failOnNoGroupsFound = value.failOnNoGroupsFound;
      this._monitorIds.internalValue = value.monitorIds;
      this._query = value.query;
      this._warmup = value.warmup;
    }
  }

  // allowed_resources - computed: false, optional: true, required: false
  private _allowedResources?: string[]; 
  public get allowedResources() {
    return this.getListAttribute('allowed_resources');
  }
  public set allowedResources(value: string[]) {
    this._allowedResources = value;
  }
  public resetAllowedResources() {
    this._allowedResources = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedResourcesInput() {
    return this._allowedResources;
  }

  // duration - computed: false, optional: true, required: false
  private _duration?: number; 
  public get duration() {
    return this.getNumberAttribute('duration');
  }
  public set duration(value: number) {
    this._duration = value;
  }
  public resetDuration() {
    this._duration = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get durationInput() {
    return this._duration;
  }

  // excluded_resources - computed: false, optional: true, required: false
  private _excludedResources?: string[]; 
  public get excludedResources() {
    return this.getListAttribute('excluded_resources');
  }
  public set excludedResources(value: string[]) {
    this._excludedResources = value;
  }
  public resetExcludedResources() {
    this._excludedResources = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get excludedResourcesInput() {
    return this._excludedResources;
  }

  // fail_on_no_data - computed: false, optional: true, required: false
  private _failOnNoData?: boolean | cdktn.IResolvable; 
  public get failOnNoData() {
    return this.getBooleanAttribute('fail_on_no_data');
  }
  public set failOnNoData(value: boolean | cdktn.IResolvable) {
    this._failOnNoData = value;
  }
  public resetFailOnNoData() {
    this._failOnNoData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get failOnNoDataInput() {
    return this._failOnNoData;
  }

  // fail_on_no_groups_found - computed: false, optional: true, required: false
  private _failOnNoGroupsFound?: boolean | cdktn.IResolvable; 
  public get failOnNoGroupsFound() {
    return this.getBooleanAttribute('fail_on_no_groups_found');
  }
  public set failOnNoGroupsFound(value: boolean | cdktn.IResolvable) {
    this._failOnNoGroupsFound = value;
  }
  public resetFailOnNoGroupsFound() {
    this._failOnNoGroupsFound = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get failOnNoGroupsFoundInput() {
    return this._failOnNoGroupsFound;
  }

  // monitor_ids - computed: false, optional: true, required: false
  private _monitorIds = new DeploymentGateRuleOptionsMonitorIdsList(this, "monitor_ids", false);
  public get monitorIds() {
    return this._monitorIds;
  }
  public putMonitorIds(value: DeploymentGateRuleOptionsMonitorIds[] | cdktn.IResolvable) {
    this._monitorIds.internalValue = value;
  }
  public resetMonitorIds() {
    this._monitorIds.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get monitorIdsInput() {
    return this._monitorIds.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  public resetQuery() {
    this._query = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }

  // warmup - computed: false, optional: true, required: false
  private _warmup?: number; 
  public get warmup() {
    return this.getNumberAttribute('warmup');
  }
  public set warmup(value: number) {
    this._warmup = value;
  }
  public resetWarmup() {
    this._warmup = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get warmupInput() {
    return this._warmup;
  }
}
export interface DeploymentGateRule {
  /**
  * Whether the rule is in dry run mode.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#dry_run DeploymentGate#dry_run}
  */
  readonly dryRun?: boolean | cdktn.IResolvable;
  /**
  * The rule name. Must be unique within the deployment gate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#name DeploymentGate#name}
  */
  readonly name: string;
  /**
  * The rule type: 'faulty_deployment_detection', 'monitor', or 'bits_deployment_analysis'.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#type DeploymentGate#type}
  */
  readonly type: string;
  /**
  * options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#options DeploymentGate#options}
  */
  readonly options?: DeploymentGateRuleOptions;
}

export function deploymentGateRuleToTerraform(struct?: DeploymentGateRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dry_run: cdktn.booleanToTerraform(struct!.dryRun),
    name: cdktn.stringToTerraform(struct!.name),
    type: cdktn.stringToTerraform(struct!.type),
    options: deploymentGateRuleOptionsToTerraform(struct!.options),
  }
}


export function deploymentGateRuleToHclTerraform(struct?: DeploymentGateRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dry_run: {
      value: cdktn.booleanToHclTerraform(struct!.dryRun),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    options: {
      value: deploymentGateRuleOptionsToHclTerraform(struct!.options),
      isBlock: true,
      type: "struct",
      storageClassType: "DeploymentGateRuleOptions",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DeploymentGateRuleOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DeploymentGateRule | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dryRun !== undefined) {
      hasAnyValues = true;
      internalValueResult.dryRun = this._dryRun;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._options?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.options = this._options?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DeploymentGateRule | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._dryRun = undefined;
      this._name = undefined;
      this._type = undefined;
      this._options.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._dryRun = value.dryRun;
      this._name = value.name;
      this._type = value.type;
      this._options.internalValue = value.options;
    }
  }

  // dry_run - computed: true, optional: true, required: false
  private _dryRun?: boolean | cdktn.IResolvable; 
  public get dryRun() {
    return this.getBooleanAttribute('dry_run');
  }
  public set dryRun(value: boolean | cdktn.IResolvable) {
    this._dryRun = value;
  }
  public resetDryRun() {
    this._dryRun = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dryRunInput() {
    return this._dryRun;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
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

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // options - computed: false, optional: true, required: false
  private _options = new DeploymentGateRuleOptionsOutputReference(this, "options");
  public get options() {
    return this._options;
  }
  public putOptions(value: DeploymentGateRuleOptions) {
    this._options.internalValue = value;
  }
  public resetOptions() {
    this._options.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optionsInput() {
    return this._options.internalValue;
  }
}

export class DeploymentGateRuleList extends cdktn.ComplexList {
  public internalValue? : DeploymentGateRule[] | cdktn.IResolvable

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
  public get(index: number): DeploymentGateRuleOutputReference {
    return new DeploymentGateRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate datadog_deployment_gate}
*/
export class DeploymentGate extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_deployment_gate";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DeploymentGate resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DeploymentGate to import
  * @param importFromId The id of the existing DeploymentGate that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DeploymentGate to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_deployment_gate", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/deployment_gate datadog_deployment_gate} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DeploymentGateConfig
  */
  public constructor(scope: Construct, id: string, config: DeploymentGateConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_deployment_gate',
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
    this._dryRun = config.dryRun;
    this._env = config.env;
    this._identifier = config.identifier;
    this._service = config.service;
    this._rule.internalValue = config.rule;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // dry_run - computed: true, optional: true, required: false
  private _dryRun?: boolean | cdktn.IResolvable; 
  public get dryRun() {
    return this.getBooleanAttribute('dry_run');
  }
  public set dryRun(value: boolean | cdktn.IResolvable) {
    this._dryRun = value;
  }
  public resetDryRun() {
    this._dryRun = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dryRunInput() {
    return this._dryRun;
  }

  // env - computed: false, optional: false, required: true
  private _env?: string; 
  public get env() {
    return this.getStringAttribute('env');
  }
  public set env(value: string) {
    this._env = value;
  }
  // Temporarily expose input value. Use with caution.
  public get envInput() {
    return this._env;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // identifier - computed: true, optional: true, required: false
  private _identifier?: string; 
  public get identifier() {
    return this.getStringAttribute('identifier');
  }
  public set identifier(value: string) {
    this._identifier = value;
  }
  public resetIdentifier() {
    this._identifier = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identifierInput() {
    return this._identifier;
  }

  // service - computed: false, optional: false, required: true
  private _service?: string; 
  public get service() {
    return this.getStringAttribute('service');
  }
  public set service(value: string) {
    this._service = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceInput() {
    return this._service;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // rule - computed: false, optional: true, required: false
  private _rule = new DeploymentGateRuleList(this, "rule", false);
  public get rule() {
    return this._rule;
  }
  public putRule(value: DeploymentGateRule[] | cdktn.IResolvable) {
    this._rule.internalValue = value;
  }
  public resetRule() {
    this._rule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ruleInput() {
    return this._rule.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      dry_run: cdktn.booleanToTerraform(this._dryRun),
      env: cdktn.stringToTerraform(this._env),
      identifier: cdktn.stringToTerraform(this._identifier),
      service: cdktn.stringToTerraform(this._service),
      rule: cdktn.listMapper(deploymentGateRuleToTerraform, true)(this._rule.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      dry_run: {
        value: cdktn.booleanToHclTerraform(this._dryRun),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      env: {
        value: cdktn.stringToHclTerraform(this._env),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      identifier: {
        value: cdktn.stringToHclTerraform(this._identifier),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service: {
        value: cdktn.stringToHclTerraform(this._service),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      rule: {
        value: cdktn.listMapperHcl(deploymentGateRuleToHclTerraform, true)(this._rule.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "DeploymentGateRuleList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
