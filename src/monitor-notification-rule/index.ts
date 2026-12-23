/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface MonitorNotificationRuleConfig extends cdktn.TerraformMetaArguments {
  /**
  * Use dynamic recipients to route notifications to the owners of the team or service tagged on the monitor alert, instead of a fixed list of recipients. Cannot be used with `recipients` or `conditional_recipients`, or with an enabled `bundle_config`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#dynamic_recipients MonitorNotificationRule#dynamic_recipients}
  */
  readonly dynamicRecipients?: MonitorNotificationRuleDynamicRecipients;
  /**
  * The name of the monitor notification rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#name MonitorNotificationRule#name}
  */
  readonly name: string;
  /**
  * List of recipients to notify. Cannot be used with `conditional_recipients` or `dynamic_recipients`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#recipients MonitorNotificationRule#recipients}
  */
  readonly recipients?: string[];
  /**
  * Additional options for the monitor notification rule. If omitted, the value stored in Datadog is kept.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#rule_options MonitorNotificationRule#rule_options}
  */
  readonly ruleOptions?: MonitorNotificationRuleRuleOptions;
  /**
  * bundle_config block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#bundle_config MonitorNotificationRule#bundle_config}
  */
  readonly bundleConfig?: MonitorNotificationRuleBundleConfig;
  /**
  * conditional_recipients block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#conditional_recipients MonitorNotificationRule#conditional_recipients}
  */
  readonly conditionalRecipients?: MonitorNotificationRuleConditionalRecipients;
  /**
  * filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#filter MonitorNotificationRule#filter}
  */
  readonly filter?: MonitorNotificationRuleFilter;
}
export interface MonitorNotificationRuleDynamicRecipients {
  /**
  * The notification channel types to route to. Each channel type must already be set up for the organization. When omitted, notifications are routed to all channel types, including channel types set up later.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#channel_types MonitorNotificationRule#channel_types}
  */
  readonly channelTypes?: string[];
  /**
  * Recipients to notify when no owner can be resolved from the alert. Uses the same format as the monitor `message` field. Must not start with an '@'.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#fallback_recipients MonitorNotificationRule#fallback_recipients}
  */
  readonly fallbackRecipients: string[];
  /**
  * How owners are resolved: `team` routes to the teams in the alert's `team` tag, and `service` routes to the owners of the service in the alert's `service` tag. Valid values are `team`, `service`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#type MonitorNotificationRule#type}
  */
  readonly type: string;
}

export function monitorNotificationRuleDynamicRecipientsToTerraform(struct?: MonitorNotificationRuleDynamicRecipients | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    channel_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.channelTypes),
    fallback_recipients: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.fallbackRecipients),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function monitorNotificationRuleDynamicRecipientsToHclTerraform(struct?: MonitorNotificationRuleDynamicRecipients | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    channel_types: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.channelTypes),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    fallback_recipients: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.fallbackRecipients),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleDynamicRecipientsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MonitorNotificationRuleDynamicRecipients | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._channelTypes !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelTypes = this._channelTypes;
    }
    if (this._fallbackRecipients !== undefined) {
      hasAnyValues = true;
      internalValueResult.fallbackRecipients = this._fallbackRecipients;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleDynamicRecipients | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._channelTypes = undefined;
      this._fallbackRecipients = undefined;
      this._type = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._channelTypes = value.channelTypes;
      this._fallbackRecipients = value.fallbackRecipients;
      this._type = value.type;
    }
  }

  // channel_types - computed: false, optional: true, required: false
  private _channelTypes?: string[]; 
  public get channelTypes() {
    return cdktn.Fn.tolist(this.getListAttribute('channel_types'));
  }
  public set channelTypes(value: string[]) {
    this._channelTypes = value;
  }
  public resetChannelTypes() {
    this._channelTypes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelTypesInput() {
    return this._channelTypes;
  }

  // fallback_recipients - computed: false, optional: false, required: true
  private _fallbackRecipients?: string[]; 
  public get fallbackRecipients() {
    return cdktn.Fn.tolist(this.getListAttribute('fallback_recipients'));
  }
  public set fallbackRecipients(value: string[]) {
    this._fallbackRecipients = value;
  }
  // Temporarily expose input value. Use with caution.
  public get fallbackRecipientsInput() {
    return this._fallbackRecipients;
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
}
export interface MonitorNotificationRuleRuleOptions {
  /**
  * Whether notifications from this rule are threaded. When `true`, follow-up notifications for the same monitor alert are posted in Slack as replies to the first notification. Cannot be `true` when `bundle_config` is set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#is_threaded MonitorNotificationRule#is_threaded}
  */
  readonly isThreaded: boolean | cdktn.IResolvable;
}

export function monitorNotificationRuleRuleOptionsToTerraform(struct?: MonitorNotificationRuleRuleOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_threaded: cdktn.booleanToTerraform(struct!.isThreaded),
  }
}


export function monitorNotificationRuleRuleOptionsToHclTerraform(struct?: MonitorNotificationRuleRuleOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_threaded: {
      value: cdktn.booleanToHclTerraform(struct!.isThreaded),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleRuleOptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MonitorNotificationRuleRuleOptions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isThreaded !== undefined) {
      hasAnyValues = true;
      internalValueResult.isThreaded = this._isThreaded;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleRuleOptions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isThreaded = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isThreaded = value.isThreaded;
    }
  }

  // is_threaded - computed: true, optional: false, required: true
  private _isThreaded?: boolean | cdktn.IResolvable; 
  public get isThreaded() {
    return this.getBooleanAttribute('is_threaded');
  }
  public set isThreaded(value: boolean | cdktn.IResolvable) {
    this._isThreaded = value;
  }
  // Temporarily expose input value. Use with caution.
  public get isThreadedInput() {
    return this._isThreaded;
  }
}
export interface MonitorNotificationRuleBundleConfig {
  /**
  * Duration of the bundling period
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#duration MonitorNotificationRule#duration}
  */
  readonly duration?: number;
  /**
  * Whether alert bundling is enabled for this rule. **Note**: This field is in preview and is subject to change. If you have any feedback, contact [Datadog support](https://docs.datadoghq.com/help/).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#enabled MonitorNotificationRule#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function monitorNotificationRuleBundleConfigToTerraform(struct?: MonitorNotificationRuleBundleConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    duration: cdktn.numberToTerraform(struct!.duration),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function monitorNotificationRuleBundleConfigToHclTerraform(struct?: MonitorNotificationRuleBundleConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    duration: {
      value: cdktn.numberToHclTerraform(struct!.duration),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleBundleConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MonitorNotificationRuleBundleConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._duration !== undefined) {
      hasAnyValues = true;
      internalValueResult.duration = this._duration;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleBundleConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._duration = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._duration = value.duration;
      this._enabled = value.enabled;
    }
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

  // enabled - computed: false, optional: true, required: false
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
}
export interface MonitorNotificationRuleConditionalRecipientsConditions {
  /**
  * A list of recipients to notify. Uses the same format as the monitor message field. Must not start with an '@'.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#recipients MonitorNotificationRule#recipients}
  */
  readonly recipients: string[];
  /**
  * Defines the condition under which the recipients are notified. Supported formats: Monitor status condition using `transition_type:<status>` (for example `transition_type:is_alert`) or a single tag `key:value pair` (for example `env:prod`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#scope MonitorNotificationRule#scope}
  */
  readonly scope: string;
}

export function monitorNotificationRuleConditionalRecipientsConditionsToTerraform(struct?: MonitorNotificationRuleConditionalRecipientsConditions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    recipients: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.recipients),
    scope: cdktn.stringToTerraform(struct!.scope),
  }
}


export function monitorNotificationRuleConditionalRecipientsConditionsToHclTerraform(struct?: MonitorNotificationRuleConditionalRecipientsConditions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    recipients: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.recipients),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleConditionalRecipientsConditionsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): MonitorNotificationRuleConditionalRecipientsConditions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._recipients !== undefined) {
      hasAnyValues = true;
      internalValueResult.recipients = this._recipients;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleConditionalRecipientsConditions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._recipients = undefined;
      this._scope = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._recipients = value.recipients;
      this._scope = value.scope;
    }
  }

  // recipients - computed: false, optional: false, required: true
  private _recipients?: string[]; 
  public get recipients() {
    return cdktn.Fn.tolist(this.getListAttribute('recipients'));
  }
  public set recipients(value: string[]) {
    this._recipients = value;
  }
  // Temporarily expose input value. Use with caution.
  public get recipientsInput() {
    return this._recipients;
  }

  // scope - computed: false, optional: false, required: true
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }
}

export class MonitorNotificationRuleConditionalRecipientsConditionsList extends cdktn.ComplexList {
  public internalValue? : MonitorNotificationRuleConditionalRecipientsConditions[] | cdktn.IResolvable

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
  public get(index: number): MonitorNotificationRuleConditionalRecipientsConditionsOutputReference {
    return new MonitorNotificationRuleConditionalRecipientsConditionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface MonitorNotificationRuleConditionalRecipients {
  /**
  * If none of the `conditions` applied, `fallback_recipients` will get notified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#fallback_recipients MonitorNotificationRule#fallback_recipients}
  */
  readonly fallbackRecipients?: string[];
  /**
  * conditions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#conditions MonitorNotificationRule#conditions}
  */
  readonly conditions?: MonitorNotificationRuleConditionalRecipientsConditions[] | cdktn.IResolvable;
}

export function monitorNotificationRuleConditionalRecipientsToTerraform(struct?: MonitorNotificationRuleConditionalRecipients | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fallback_recipients: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.fallbackRecipients),
    conditions: cdktn.listMapper(monitorNotificationRuleConditionalRecipientsConditionsToTerraform, true)(struct!.conditions),
  }
}


export function monitorNotificationRuleConditionalRecipientsToHclTerraform(struct?: MonitorNotificationRuleConditionalRecipients | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fallback_recipients: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.fallbackRecipients),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    conditions: {
      value: cdktn.listMapperHcl(monitorNotificationRuleConditionalRecipientsConditionsToHclTerraform, true)(struct!.conditions),
      isBlock: true,
      type: "list",
      storageClassType: "MonitorNotificationRuleConditionalRecipientsConditionsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleConditionalRecipientsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MonitorNotificationRuleConditionalRecipients | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fallbackRecipients !== undefined) {
      hasAnyValues = true;
      internalValueResult.fallbackRecipients = this._fallbackRecipients;
    }
    if (this._conditions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.conditions = this._conditions?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleConditionalRecipients | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._fallbackRecipients = undefined;
      this._conditions.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._fallbackRecipients = value.fallbackRecipients;
      this._conditions.internalValue = value.conditions;
    }
  }

  // fallback_recipients - computed: false, optional: true, required: false
  private _fallbackRecipients?: string[]; 
  public get fallbackRecipients() {
    return cdktn.Fn.tolist(this.getListAttribute('fallback_recipients'));
  }
  public set fallbackRecipients(value: string[]) {
    this._fallbackRecipients = value;
  }
  public resetFallbackRecipients() {
    this._fallbackRecipients = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fallbackRecipientsInput() {
    return this._fallbackRecipients;
  }

  // conditions - computed: false, optional: true, required: false
  private _conditions = new MonitorNotificationRuleConditionalRecipientsConditionsList(this, "conditions", false);
  public get conditions() {
    return this._conditions;
  }
  public putConditions(value: MonitorNotificationRuleConditionalRecipientsConditions[] | cdktn.IResolvable) {
    this._conditions.internalValue = value;
  }
  public resetConditions() {
    this._conditions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conditionsInput() {
    return this._conditions.internalValue;
  }
}
export interface MonitorNotificationRuleFilter {
  /**
  * A scope expression composed of `key:value` pairs (such as `env:prod`) with boolean operators (AND, OR, NOT) and parentheses for grouping.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#scope MonitorNotificationRule#scope}
  */
  readonly scope?: string;
  /**
  * A list of tag key:value pairs (e.g. team:product). All tags must match (AND semantics).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#tags MonitorNotificationRule#tags}
  */
  readonly tags?: string[];
}

export function monitorNotificationRuleFilterToTerraform(struct?: MonitorNotificationRuleFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    scope: cdktn.stringToTerraform(struct!.scope),
    tags: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tags),
  }
}


export function monitorNotificationRuleFilterToHclTerraform(struct?: MonitorNotificationRuleFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tags: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tags),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MonitorNotificationRuleFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MonitorNotificationRuleFilter | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._tags !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MonitorNotificationRuleFilter | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._scope = undefined;
      this._tags = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._scope = value.scope;
      this._tags = value.tags;
    }
  }

  // scope - computed: false, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // tags - computed: false, optional: true, required: false
  private _tags?: string[]; 
  public get tags() {
    return cdktn.Fn.tolist(this.getListAttribute('tags'));
  }
  public set tags(value: string[]) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule datadog_monitor_notification_rule}
*/
export class MonitorNotificationRule extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_monitor_notification_rule";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a MonitorNotificationRule resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the MonitorNotificationRule to import
  * @param importFromId The id of the existing MonitorNotificationRule that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the MonitorNotificationRule to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_monitor_notification_rule", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor_notification_rule datadog_monitor_notification_rule} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options MonitorNotificationRuleConfig
  */
  public constructor(scope: Construct, id: string, config: MonitorNotificationRuleConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_monitor_notification_rule',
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
    this._dynamicRecipients.internalValue = config.dynamicRecipients;
    this._name = config.name;
    this._recipients = config.recipients;
    this._ruleOptions.internalValue = config.ruleOptions;
    this._bundleConfig.internalValue = config.bundleConfig;
    this._conditionalRecipients.internalValue = config.conditionalRecipients;
    this._filter.internalValue = config.filter;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // dynamic_recipients - computed: false, optional: true, required: false
  private _dynamicRecipients = new MonitorNotificationRuleDynamicRecipientsOutputReference(this, "dynamic_recipients");
  public get dynamicRecipients() {
    return this._dynamicRecipients;
  }
  public putDynamicRecipients(value: MonitorNotificationRuleDynamicRecipients) {
    this._dynamicRecipients.internalValue = value;
  }
  public resetDynamicRecipients() {
    this._dynamicRecipients.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dynamicRecipientsInput() {
    return this._dynamicRecipients.internalValue;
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

  // recipients - computed: false, optional: true, required: false
  private _recipients?: string[]; 
  public get recipients() {
    return cdktn.Fn.tolist(this.getListAttribute('recipients'));
  }
  public set recipients(value: string[]) {
    this._recipients = value;
  }
  public resetRecipients() {
    this._recipients = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get recipientsInput() {
    return this._recipients;
  }

  // rule_options - computed: true, optional: true, required: false
  private _ruleOptions = new MonitorNotificationRuleRuleOptionsOutputReference(this, "rule_options");
  public get ruleOptions() {
    return this._ruleOptions;
  }
  public putRuleOptions(value: MonitorNotificationRuleRuleOptions) {
    this._ruleOptions.internalValue = value;
  }
  public resetRuleOptions() {
    this._ruleOptions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ruleOptionsInput() {
    return this._ruleOptions.internalValue;
  }

  // bundle_config - computed: false, optional: true, required: false
  private _bundleConfig = new MonitorNotificationRuleBundleConfigOutputReference(this, "bundle_config");
  public get bundleConfig() {
    return this._bundleConfig;
  }
  public putBundleConfig(value: MonitorNotificationRuleBundleConfig) {
    this._bundleConfig.internalValue = value;
  }
  public resetBundleConfig() {
    this._bundleConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bundleConfigInput() {
    return this._bundleConfig.internalValue;
  }

  // conditional_recipients - computed: false, optional: true, required: false
  private _conditionalRecipients = new MonitorNotificationRuleConditionalRecipientsOutputReference(this, "conditional_recipients");
  public get conditionalRecipients() {
    return this._conditionalRecipients;
  }
  public putConditionalRecipients(value: MonitorNotificationRuleConditionalRecipients) {
    this._conditionalRecipients.internalValue = value;
  }
  public resetConditionalRecipients() {
    this._conditionalRecipients.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conditionalRecipientsInput() {
    return this._conditionalRecipients.internalValue;
  }

  // filter - computed: false, optional: true, required: false
  private _filter = new MonitorNotificationRuleFilterOutputReference(this, "filter");
  public get filter() {
    return this._filter;
  }
  public putFilter(value: MonitorNotificationRuleFilter) {
    this._filter.internalValue = value;
  }
  public resetFilter() {
    this._filter.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput() {
    return this._filter.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      dynamic_recipients: monitorNotificationRuleDynamicRecipientsToTerraform(this._dynamicRecipients.internalValue),
      name: cdktn.stringToTerraform(this._name),
      recipients: cdktn.listMapper(cdktn.stringToTerraform, false)(this._recipients),
      rule_options: monitorNotificationRuleRuleOptionsToTerraform(this._ruleOptions.internalValue),
      bundle_config: monitorNotificationRuleBundleConfigToTerraform(this._bundleConfig.internalValue),
      conditional_recipients: monitorNotificationRuleConditionalRecipientsToTerraform(this._conditionalRecipients.internalValue),
      filter: monitorNotificationRuleFilterToTerraform(this._filter.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      dynamic_recipients: {
        value: monitorNotificationRuleDynamicRecipientsToHclTerraform(this._dynamicRecipients.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MonitorNotificationRuleDynamicRecipients",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      recipients: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._recipients),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      rule_options: {
        value: monitorNotificationRuleRuleOptionsToHclTerraform(this._ruleOptions.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MonitorNotificationRuleRuleOptions",
      },
      bundle_config: {
        value: monitorNotificationRuleBundleConfigToHclTerraform(this._bundleConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MonitorNotificationRuleBundleConfig",
      },
      conditional_recipients: {
        value: monitorNotificationRuleConditionalRecipientsToHclTerraform(this._conditionalRecipients.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MonitorNotificationRuleConditionalRecipients",
      },
      filter: {
        value: monitorNotificationRuleFilterToHclTerraform(this._filter.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MonitorNotificationRuleFilter",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
