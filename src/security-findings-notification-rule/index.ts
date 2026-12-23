/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface SecurityFindingsNotificationRuleConfig extends cdktn.TerraformMetaArguments {
  /**
  * How the rule groups notifications. When the window is not `0`, all new findings within the window are sent as one notification.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#aggregation SecurityFindingsNotificationRule#aggregation}
  */
  readonly aggregation: SecurityFindingsNotificationRuleAggregation;
  /**
  * Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#enabled SecurityFindingsNotificationRule#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the notification rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#name SecurityFindingsNotificationRule#name}
  */
  readonly name: string;
  /**
  * The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#routing SecurityFindingsNotificationRule#routing}
  */
  readonly routing: SecurityFindingsNotificationRuleRouting;
  /**
  * The findings the rule sends notifications for, by finding types and an optional search query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#rule SecurityFindingsNotificationRule#rule}
  */
  readonly rule: SecurityFindingsNotificationRuleRule;
}
export interface SecurityFindingsNotificationRuleAggregation {
  /**
  * The time window in milliseconds during which new findings are grouped into one notification. `0` sends one notification per new finding. Any other value must be between `1800000` (30 minutes) and `1209600000` (14 days), both bounds included; values between `1` and `1799999` are not supported. Must be `0` when the routing mode is `dynamic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#window SecurityFindingsNotificationRule#window}
  */
  readonly window: number;
}

export function securityFindingsNotificationRuleAggregationToTerraform(struct?: SecurityFindingsNotificationRuleAggregation | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    window: cdktn.numberToTerraform(struct!.window),
  }
}


export function securityFindingsNotificationRuleAggregationToHclTerraform(struct?: SecurityFindingsNotificationRuleAggregation | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    window: {
      value: cdktn.numberToHclTerraform(struct!.window),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class SecurityFindingsNotificationRuleAggregationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): SecurityFindingsNotificationRuleAggregation | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._window !== undefined) {
      hasAnyValues = true;
      internalValueResult.window = this._window;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: SecurityFindingsNotificationRuleAggregation | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._window = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._window = value.window;
    }
  }

  // window - computed: false, optional: false, required: true
  private _window?: number; 
  public get window() {
    return this.getNumberAttribute('window');
  }
  public set window(value: number) {
    this._window = value;
  }
  // Temporarily expose input value. Use with caution.
  public get windowInput() {
    return this._window;
  }
}
export interface SecurityFindingsNotificationRuleCreatedBy {
}

export function securityFindingsNotificationRuleCreatedByToTerraform(struct?: SecurityFindingsNotificationRuleCreatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function securityFindingsNotificationRuleCreatedByToHclTerraform(struct?: SecurityFindingsNotificationRuleCreatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class SecurityFindingsNotificationRuleCreatedByOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): SecurityFindingsNotificationRuleCreatedBy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: SecurityFindingsNotificationRuleCreatedBy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}
export interface SecurityFindingsNotificationRuleModifiedBy {
}

export function securityFindingsNotificationRuleModifiedByToTerraform(struct?: SecurityFindingsNotificationRuleModifiedBy): any {
  return securityFindingsNotificationRuleCreatedByToTerraform(struct);
}

export function securityFindingsNotificationRuleModifiedByToHclTerraform(struct?: SecurityFindingsNotificationRuleModifiedBy): any {
  return securityFindingsNotificationRuleCreatedByToHclTerraform(struct);
}
export interface SecurityFindingsNotificationRuleRouting {
  /**
  * The target notified when the finding cannot be routed to a team. It accepts the same target types as `targets`. Case, incident, Jira, and Linear targets are not supported. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `dynamic`, not allowed when the mode is `manual`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#fallback SecurityFindingsNotificationRule#fallback}
  */
  readonly fallback?: string;
  /**
  * The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding. Valid values are `manual`, `dynamic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#mode SecurityFindingsNotificationRule#mode}
  */
  readonly mode: string;
  /**
  * The targets to notify when the routing mode is `manual`. Target types include email addresses, Slack channels, and PagerDuty services. Targets that rely on an integration only receive notifications when it is set up. Case, incident, Jira, and Linear targets are not supported; to create tickets automatically, use the `datadog_security_findings_ticket_creation_rule` resource. Workflow targets are not allowed when the aggregation window is not `0`. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `manual`, not allowed when the mode is `dynamic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#targets SecurityFindingsNotificationRule#targets}
  */
  readonly targets?: string[];
}

export function securityFindingsNotificationRuleRoutingToTerraform(struct?: SecurityFindingsNotificationRuleRouting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fallback: cdktn.stringToTerraform(struct!.fallback),
    mode: cdktn.stringToTerraform(struct!.mode),
    targets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.targets),
  }
}


export function securityFindingsNotificationRuleRoutingToHclTerraform(struct?: SecurityFindingsNotificationRuleRouting | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fallback: {
      value: cdktn.stringToHclTerraform(struct!.fallback),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    mode: {
      value: cdktn.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    targets: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.targets),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class SecurityFindingsNotificationRuleRoutingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): SecurityFindingsNotificationRuleRouting | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fallback !== undefined) {
      hasAnyValues = true;
      internalValueResult.fallback = this._fallback;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    if (this._targets !== undefined) {
      hasAnyValues = true;
      internalValueResult.targets = this._targets;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: SecurityFindingsNotificationRuleRouting | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._fallback = undefined;
      this._mode = undefined;
      this._targets = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._fallback = value.fallback;
      this._mode = value.mode;
      this._targets = value.targets;
    }
  }

  // fallback - computed: false, optional: true, required: false
  private _fallback?: string; 
  public get fallback() {
    return this.getStringAttribute('fallback');
  }
  public set fallback(value: string) {
    this._fallback = value;
  }
  public resetFallback() {
    this._fallback = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fallbackInput() {
    return this._fallback;
  }

  // mode - computed: false, optional: false, required: true
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }

  // targets - computed: false, optional: true, required: false
  private _targets?: string[]; 
  public get targets() {
    return cdktn.Fn.tolist(this.getListAttribute('targets'));
  }
  public set targets(value: string[]) {
    this._targets = value;
  }
  public resetTargets() {
    this._targets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetsInput() {
    return this._targets;
  }
}
export interface SecurityFindingsNotificationRuleRule {
  /**
  * The finding types that the notification rule applies to. The rule matches any finding whose type is in the list. At least one is required, and each type may appear only once. Allowed values: `api_security`, `attack_path`, `host_and_container_vulnerability`, `iac_misconfiguration`, `identity_risk`, `library_vulnerability`, `misconfiguration`, `runtime_code_vulnerability`, `secret`, `sensitive_data`, `static_code_vulnerability`, and `workload_activity`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#finding_types SecurityFindingsNotificationRule#finding_types}
  */
  readonly findingTypes: string[];
  /**
  * The search query following the findings search syntax. Severity can be filtered directly in the query, for example `@severity:critical`. When empty, the rule matches all findings of the selected finding types. The `@workflow.*` and `@_dd.*` namespaces and the `@compliance.evaluation` and `@status` fields are not permitted. For a reference of available fields, see the [Security Findings schema documentation](https://docs.datadoghq.com/security/guide/findings-schema/). Defaults to `""`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#query SecurityFindingsNotificationRule#query}
  */
  readonly query?: string;
}

export function securityFindingsNotificationRuleRuleToTerraform(struct?: SecurityFindingsNotificationRuleRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    finding_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.findingTypes),
    query: cdktn.stringToTerraform(struct!.query),
  }
}


export function securityFindingsNotificationRuleRuleToHclTerraform(struct?: SecurityFindingsNotificationRuleRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    finding_types: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.findingTypes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class SecurityFindingsNotificationRuleRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): SecurityFindingsNotificationRuleRule | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._findingTypes !== undefined) {
      hasAnyValues = true;
      internalValueResult.findingTypes = this._findingTypes;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: SecurityFindingsNotificationRuleRule | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._findingTypes = undefined;
      this._query = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._findingTypes = value.findingTypes;
      this._query = value.query;
    }
  }

  // finding_types - computed: false, optional: false, required: true
  private _findingTypes?: string[]; 
  public get findingTypes() {
    return cdktn.Fn.tolist(this.getListAttribute('finding_types'));
  }
  public set findingTypes(value: string[]) {
    this._findingTypes = value;
  }
  // Temporarily expose input value. Use with caution.
  public get findingTypesInput() {
    return this._findingTypes;
  }

  // query - computed: true, optional: true, required: false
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
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule datadog_security_findings_notification_rule}
*/
export class SecurityFindingsNotificationRule extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_security_findings_notification_rule";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a SecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the SecurityFindingsNotificationRule to import
  * @param importFromId The id of the existing SecurityFindingsNotificationRule that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the SecurityFindingsNotificationRule to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_security_findings_notification_rule", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule datadog_security_findings_notification_rule} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options SecurityFindingsNotificationRuleConfig
  */
  public constructor(scope: Construct, id: string, config: SecurityFindingsNotificationRuleConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_security_findings_notification_rule',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.35.0',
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
    this._aggregation.internalValue = config.aggregation;
    this._enabled = config.enabled;
    this._name = config.name;
    this._routing.internalValue = config.routing;
    this._rule.internalValue = config.rule;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // aggregation - computed: false, optional: false, required: true
  private _aggregation = new SecurityFindingsNotificationRuleAggregationOutputReference(this, "aggregation");
  public get aggregation() {
    return this._aggregation;
  }
  public putAggregation(value: SecurityFindingsNotificationRuleAggregation) {
    this._aggregation.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get aggregationInput() {
    return this._aggregation.internalValue;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getNumberAttribute('created_at');
  }

  // created_by - computed: true, optional: false, required: false
  private _createdBy = new SecurityFindingsNotificationRuleCreatedByOutputReference(this, "created_by");
  public get createdBy() {
    return this._createdBy;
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

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // modified_at - computed: true, optional: false, required: false
  public get modifiedAt() {
    return this.getNumberAttribute('modified_at');
  }

  // modified_by - computed: true, optional: false, required: false
  private _modifiedBy = new SecurityFindingsNotificationRuleCreatedByOutputReference(this, "modified_by");
  public get modifiedBy() {
    return this._modifiedBy;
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

  // routing - computed: false, optional: false, required: true
  private _routing = new SecurityFindingsNotificationRuleRoutingOutputReference(this, "routing");
  public get routing() {
    return this._routing;
  }
  public putRouting(value: SecurityFindingsNotificationRuleRouting) {
    this._routing.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get routingInput() {
    return this._routing.internalValue;
  }

  // rule - computed: false, optional: false, required: true
  private _rule = new SecurityFindingsNotificationRuleRuleOutputReference(this, "rule");
  public get rule() {
    return this._rule;
  }
  public putRule(value: SecurityFindingsNotificationRuleRule) {
    this._rule.internalValue = value;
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
      aggregation: securityFindingsNotificationRuleAggregationToTerraform(this._aggregation.internalValue),
      enabled: cdktn.booleanToTerraform(this._enabled),
      name: cdktn.stringToTerraform(this._name),
      routing: securityFindingsNotificationRuleRoutingToTerraform(this._routing.internalValue),
      rule: securityFindingsNotificationRuleRuleToTerraform(this._rule.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      aggregation: {
        value: securityFindingsNotificationRuleAggregationToHclTerraform(this._aggregation.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "SecurityFindingsNotificationRuleAggregation",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      routing: {
        value: securityFindingsNotificationRuleRoutingToHclTerraform(this._routing.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "SecurityFindingsNotificationRuleRouting",
      },
      rule: {
        value: securityFindingsNotificationRuleRuleToHclTerraform(this._rule.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "SecurityFindingsNotificationRuleRule",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
