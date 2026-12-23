/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface EventPipelineConfig extends cdktn.TerraformMetaArguments {
  /**
  * A description of the event pipeline. Omit it for no description; an empty string isn't accepted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description EventPipeline#description}
  */
  readonly description?: string;
  /**
  * The filter that selects which events the pipeline processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter EventPipeline#filter}
  */
  readonly filter?: EventPipelineFilter;
  /**
  * Whether the event pipeline is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the event pipeline.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name: string;
  /**
  * The ordered list of processors applied to events that match the pipeline filter. Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors EventPipeline#processors}
  */
  readonly processors?: EventPipelineProcessors[] | cdktn.IResolvable;
  /**
  * A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags EventPipeline#tags}
  */
  readonly tags?: string[];
}
export interface EventPipelineFilter {
  /**
  * The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query EventPipeline#query}
  */
  readonly query: string;
}

export function eventPipelineFilterToTerraform(struct?: EventPipelineFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    query: cdktn.stringToTerraform(struct!.query),
  }
}


export function eventPipelineFilterToHclTerraform(struct?: EventPipelineFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class EventPipelineFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineFilter | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineFilter | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._query = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._query = value.query;
    }
  }

  // query - computed: false, optional: false, required: true
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }
}
export interface EventPipelineProcessorsAggregationKeyProcessor {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Whether to replace an aggregation key the event already has. If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing EventPipeline#overwrite_existing}
  */
  readonly overwriteExisting?: boolean | cdktn.IResolvable;
  /**
  * Event attributes and tags whose values are hashed into the aggregation key. Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources EventPipeline#sources}
  */
  readonly sources: string[];
}

export function eventPipelineProcessorsAggregationKeyProcessorToTerraform(struct?: EventPipelineProcessorsAggregationKeyProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    overwrite_existing: cdktn.booleanToTerraform(struct!.overwriteExisting),
    sources: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.sources),
  }
}


export function eventPipelineProcessorsAggregationKeyProcessorToHclTerraform(struct?: EventPipelineProcessorsAggregationKeyProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    overwrite_existing: {
      value: cdktn.booleanToHclTerraform(struct!.overwriteExisting),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    sources: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.sources),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsAggregationKeyProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsAggregationKeyProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._overwriteExisting !== undefined) {
      hasAnyValues = true;
      internalValueResult.overwriteExisting = this._overwriteExisting;
    }
    if (this._sources !== undefined) {
      hasAnyValues = true;
      internalValueResult.sources = this._sources;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsAggregationKeyProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._overwriteExisting = undefined;
      this._sources = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._overwriteExisting = value.overwriteExisting;
      this._sources = value.sources;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // overwrite_existing - computed: true, optional: true, required: false
  private _overwriteExisting?: boolean | cdktn.IResolvable; 
  public get overwriteExisting() {
    return this.getBooleanAttribute('overwrite_existing');
  }
  public set overwriteExisting(value: boolean | cdktn.IResolvable) {
    this._overwriteExisting = value;
  }
  public resetOverwriteExisting() {
    this._overwriteExisting = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get overwriteExistingInput() {
    return this._overwriteExisting;
  }

  // sources - computed: false, optional: false, required: true
  private _sources?: string[]; 
  public get sources() {
    return this.getListAttribute('sources');
  }
  public set sources(value: string[]) {
    this._sources = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourcesInput() {
    return this._sources;
  }
}
export interface EventPipelineProcessorsArithmeticProcessor {
  /**
  * Arithmetic operation between one or more event attributes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression EventPipeline#expression}
  */
  readonly expression: string;
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * If `true`, replaces all missing attributes in `expression` with `0`. If `false`, skips the operation when an attribute is missing. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing EventPipeline#is_replace_missing}
  */
  readonly isReplaceMissing?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Name of the attribute that contains the result of the arithmetic operation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
}

export function eventPipelineProcessorsArithmeticProcessorToTerraform(struct?: EventPipelineProcessorsArithmeticProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    expression: cdktn.stringToTerraform(struct!.expression),
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    is_replace_missing: cdktn.booleanToTerraform(struct!.isReplaceMissing),
    name: cdktn.stringToTerraform(struct!.name),
    target: cdktn.stringToTerraform(struct!.target),
  }
}


export function eventPipelineProcessorsArithmeticProcessorToHclTerraform(struct?: EventPipelineProcessorsArithmeticProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    expression: {
      value: cdktn.stringToHclTerraform(struct!.expression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    is_replace_missing: {
      value: cdktn.booleanToHclTerraform(struct!.isReplaceMissing),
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
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsArithmeticProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsArithmeticProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._expression !== undefined) {
      hasAnyValues = true;
      internalValueResult.expression = this._expression;
    }
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._isReplaceMissing !== undefined) {
      hasAnyValues = true;
      internalValueResult.isReplaceMissing = this._isReplaceMissing;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsArithmeticProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._expression = undefined;
      this._isEnabled = undefined;
      this._isReplaceMissing = undefined;
      this._name = undefined;
      this._target = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._expression = value.expression;
      this._isEnabled = value.isEnabled;
      this._isReplaceMissing = value.isReplaceMissing;
      this._name = value.name;
      this._target = value.target;
    }
  }

  // expression - computed: false, optional: false, required: true
  private _expression?: string; 
  public get expression() {
    return this.getStringAttribute('expression');
  }
  public set expression(value: string) {
    this._expression = value;
  }
  // Temporarily expose input value. Use with caution.
  public get expressionInput() {
    return this._expression;
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // is_replace_missing - computed: true, optional: true, required: false
  private _isReplaceMissing?: boolean | cdktn.IResolvable; 
  public get isReplaceMissing() {
    return this.getBooleanAttribute('is_replace_missing');
  }
  public set isReplaceMissing(value: boolean | cdktn.IResolvable) {
    this._isReplaceMissing = value;
  }
  public resetIsReplaceMissing() {
    this._isReplaceMissing = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isReplaceMissingInput() {
    return this._isReplaceMissing;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }
}
export interface EventPipelineProcessorsAttributeRemapper {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Whether to override the target element if it is already set. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict EventPipeline#override_on_conflict}
  */
  readonly overrideOnConflict?: boolean | cdktn.IResolvable;
  /**
  * Whether to preserve the remapped source element instead of removing it. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source EventPipeline#preserve_source}
  */
  readonly preserveSource?: boolean | cdktn.IResolvable;
  /**
  * Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type EventPipeline#source_type}
  */
  readonly sourceType?: string;
  /**
  * List of source attributes or tags.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources EventPipeline#sources}
  */
  readonly sources: string[];
  /**
  * Final attribute or tag name to remap the sources to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
  /**
  * If the `target_type` is `attribute`, try to cast the value to this type. If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format EventPipeline#target_format}
  */
  readonly targetFormat?: string;
  /**
  * Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type EventPipeline#target_type}
  */
  readonly targetType?: string;
}

export function eventPipelineProcessorsAttributeRemapperToTerraform(struct?: EventPipelineProcessorsAttributeRemapper | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    override_on_conflict: cdktn.booleanToTerraform(struct!.overrideOnConflict),
    preserve_source: cdktn.booleanToTerraform(struct!.preserveSource),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    sources: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.sources),
    target: cdktn.stringToTerraform(struct!.target),
    target_format: cdktn.stringToTerraform(struct!.targetFormat),
    target_type: cdktn.stringToTerraform(struct!.targetType),
  }
}


export function eventPipelineProcessorsAttributeRemapperToHclTerraform(struct?: EventPipelineProcessorsAttributeRemapper | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    override_on_conflict: {
      value: cdktn.booleanToHclTerraform(struct!.overrideOnConflict),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    preserve_source: {
      value: cdktn.booleanToHclTerraform(struct!.preserveSource),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sources: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.sources),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target_format: {
      value: cdktn.stringToHclTerraform(struct!.targetFormat),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target_type: {
      value: cdktn.stringToHclTerraform(struct!.targetType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsAttributeRemapperOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsAttributeRemapper | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._overrideOnConflict !== undefined) {
      hasAnyValues = true;
      internalValueResult.overrideOnConflict = this._overrideOnConflict;
    }
    if (this._preserveSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.preserveSource = this._preserveSource;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._sources !== undefined) {
      hasAnyValues = true;
      internalValueResult.sources = this._sources;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    if (this._targetFormat !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetFormat = this._targetFormat;
    }
    if (this._targetType !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetType = this._targetType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsAttributeRemapper | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._overrideOnConflict = undefined;
      this._preserveSource = undefined;
      this._sourceType = undefined;
      this._sources = undefined;
      this._target = undefined;
      this._targetFormat = undefined;
      this._targetType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._overrideOnConflict = value.overrideOnConflict;
      this._preserveSource = value.preserveSource;
      this._sourceType = value.sourceType;
      this._sources = value.sources;
      this._target = value.target;
      this._targetFormat = value.targetFormat;
      this._targetType = value.targetType;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // override_on_conflict - computed: true, optional: true, required: false
  private _overrideOnConflict?: boolean | cdktn.IResolvable; 
  public get overrideOnConflict() {
    return this.getBooleanAttribute('override_on_conflict');
  }
  public set overrideOnConflict(value: boolean | cdktn.IResolvable) {
    this._overrideOnConflict = value;
  }
  public resetOverrideOnConflict() {
    this._overrideOnConflict = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get overrideOnConflictInput() {
    return this._overrideOnConflict;
  }

  // preserve_source - computed: true, optional: true, required: false
  private _preserveSource?: boolean | cdktn.IResolvable; 
  public get preserveSource() {
    return this.getBooleanAttribute('preserve_source');
  }
  public set preserveSource(value: boolean | cdktn.IResolvable) {
    this._preserveSource = value;
  }
  public resetPreserveSource() {
    this._preserveSource = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get preserveSourceInput() {
    return this._preserveSource;
  }

  // source_type - computed: true, optional: true, required: false
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  public resetSourceType() {
    this._sourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // sources - computed: false, optional: false, required: true
  private _sources?: string[]; 
  public get sources() {
    return this.getListAttribute('sources');
  }
  public set sources(value: string[]) {
    this._sources = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourcesInput() {
    return this._sources;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }

  // target_format - computed: false, optional: true, required: false
  private _targetFormat?: string; 
  public get targetFormat() {
    return this.getStringAttribute('target_format');
  }
  public set targetFormat(value: string) {
    this._targetFormat = value;
  }
  public resetTargetFormat() {
    this._targetFormat = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetFormatInput() {
    return this._targetFormat;
  }

  // target_type - computed: true, optional: true, required: false
  private _targetType?: string; 
  public get targetType() {
    return this.getStringAttribute('target_type');
  }
  public set targetType(value: string) {
    this._targetType = value;
  }
  public resetTargetType() {
    this._targetType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetTypeInput() {
    return this._targetType;
  }
}
export interface EventPipelineProcessorsCategoryProcessorCategoriesFilter {
  /**
  * The event search query that selects the events that belong to the category. An empty query isn't accepted; omit `filter` instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query EventPipeline#query}
  */
  readonly query: string;
}

export function eventPipelineProcessorsCategoryProcessorCategoriesFilterToTerraform(struct?: EventPipelineProcessorsCategoryProcessorCategoriesFilter | cdktn.IResolvable): any {
  return eventPipelineFilterToTerraform(struct);
}

export function eventPipelineProcessorsCategoryProcessorCategoriesFilterToHclTerraform(struct?: EventPipelineProcessorsCategoryProcessorCategoriesFilter | cdktn.IResolvable): any {
  return eventPipelineFilterToHclTerraform(struct);
}
export interface EventPipelineProcessorsCategoryProcessorCategories {
  /**
  * Filter that selects the events that belong to the category. Omit it for no filter; the API stores an omitted filter as an empty query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter EventPipeline#filter}
  */
  readonly filter?: EventPipelineProcessorsCategoryProcessorCategoriesFilter;
  /**
  * Value to assign to the target attribute when the category filter matches. Omit it for no value; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
}

export function eventPipelineProcessorsCategoryProcessorCategoriesToTerraform(struct?: EventPipelineProcessorsCategoryProcessorCategories | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    filter: eventPipelineFilterToTerraform(struct!.filter),
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function eventPipelineProcessorsCategoryProcessorCategoriesToHclTerraform(struct?: EventPipelineProcessorsCategoryProcessorCategories | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    filter: {
      value: eventPipelineFilterToHclTerraform(struct!.filter),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineFilter",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsCategoryProcessorCategoriesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): EventPipelineProcessorsCategoryProcessorCategories | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._filter?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.filter = this._filter?.internalValue;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsCategoryProcessorCategories | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._filter.internalValue = undefined;
      this._name = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._filter.internalValue = value.filter;
      this._name = value.name;
    }
  }

  // filter - computed: false, optional: true, required: false
  private _filter = new EventPipelineFilterOutputReference(this, "filter");
  public get filter() {
    return this._filter;
  }
  public putFilter(value: EventPipelineProcessorsCategoryProcessorCategoriesFilter) {
    this._filter.internalValue = value;
  }
  public resetFilter() {
    this._filter.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput(): EventPipelineProcessorsCategoryProcessorCategoriesFilter | cdktn.IResolvable | undefined {
    return this._filter.internalValue;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }
}

export class EventPipelineProcessorsCategoryProcessorCategoriesList extends cdktn.ComplexList {
  public internalValue? : EventPipelineProcessorsCategoryProcessorCategories[] | cdktn.IResolvable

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
  public get(index: number): EventPipelineProcessorsCategoryProcessorCategoriesOutputReference {
    return new EventPipelineProcessorsCategoryProcessorCategoriesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface EventPipelineProcessorsCategoryProcessor {
  /**
  * List of categories, each with a filter and the value to assign to events that match it.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories EventPipeline#categories}
  */
  readonly categories: EventPipelineProcessorsCategoryProcessorCategories[] | cdktn.IResolvable;
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Name of the target attribute whose value is defined by the matching category.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
}

export function eventPipelineProcessorsCategoryProcessorToTerraform(struct?: EventPipelineProcessorsCategoryProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    categories: cdktn.listMapper(eventPipelineProcessorsCategoryProcessorCategoriesToTerraform, false)(struct!.categories),
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    target: cdktn.stringToTerraform(struct!.target),
  }
}


export function eventPipelineProcessorsCategoryProcessorToHclTerraform(struct?: EventPipelineProcessorsCategoryProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    categories: {
      value: cdktn.listMapperHcl(eventPipelineProcessorsCategoryProcessorCategoriesToHclTerraform, false)(struct!.categories),
      isBlock: true,
      type: "list",
      storageClassType: "EventPipelineProcessorsCategoryProcessorCategoriesList",
    },
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsCategoryProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsCategoryProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._categories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.categories = this._categories?.internalValue;
    }
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsCategoryProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._categories.internalValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._target = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._categories.internalValue = value.categories;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._target = value.target;
    }
  }

  // categories - computed: false, optional: false, required: true
  private _categories = new EventPipelineProcessorsCategoryProcessorCategoriesList(this, "categories", false);
  public get categories() {
    return this._categories;
  }
  public putCategories(value: EventPipelineProcessorsCategoryProcessorCategories[] | cdktn.IResolvable) {
    this._categories.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get categoriesInput() {
    return this._categories.internalValue;
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }
}
export interface EventPipelineProcessorsDateRemapper {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * List of source attributes, in order of precedence.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources EventPipeline#sources}
  */
  readonly sources: string[];
}

export function eventPipelineProcessorsDateRemapperToTerraform(struct?: EventPipelineProcessorsDateRemapper | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    sources: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.sources),
  }
}


export function eventPipelineProcessorsDateRemapperToHclTerraform(struct?: EventPipelineProcessorsDateRemapper | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    sources: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.sources),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsDateRemapperOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsDateRemapper | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._sources !== undefined) {
      hasAnyValues = true;
      internalValueResult.sources = this._sources;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsDateRemapper | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._sources = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._sources = value.sources;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // sources - computed: false, optional: false, required: true
  private _sources?: string[]; 
  public get sources() {
    return this.getListAttribute('sources');
  }
  public set sources(value: string[]) {
    this._sources = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourcesInput() {
    return this._sources;
  }
}
export interface EventPipelineProcessorsGrokParserGrok {
  /**
  * Match rules for the grok parser, separated by a new line.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules EventPipeline#match_rules}
  */
  readonly matchRules: string;
  /**
  * Support rules for the grok parser, separated by a new line. Defaults to `""`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules EventPipeline#support_rules}
  */
  readonly supportRules?: string;
}

export function eventPipelineProcessorsGrokParserGrokToTerraform(struct?: EventPipelineProcessorsGrokParserGrok | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    match_rules: cdktn.stringToTerraform(struct!.matchRules),
    support_rules: cdktn.stringToTerraform(struct!.supportRules),
  }
}


export function eventPipelineProcessorsGrokParserGrokToHclTerraform(struct?: EventPipelineProcessorsGrokParserGrok | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    match_rules: {
      value: cdktn.stringToHclTerraform(struct!.matchRules),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    support_rules: {
      value: cdktn.stringToHclTerraform(struct!.supportRules),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsGrokParserGrokOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsGrokParserGrok | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._matchRules !== undefined) {
      hasAnyValues = true;
      internalValueResult.matchRules = this._matchRules;
    }
    if (this._supportRules !== undefined) {
      hasAnyValues = true;
      internalValueResult.supportRules = this._supportRules;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsGrokParserGrok | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._matchRules = undefined;
      this._supportRules = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._matchRules = value.matchRules;
      this._supportRules = value.supportRules;
    }
  }

  // match_rules - computed: false, optional: false, required: true
  private _matchRules?: string; 
  public get matchRules() {
    return this.getStringAttribute('match_rules');
  }
  public set matchRules(value: string) {
    this._matchRules = value;
  }
  // Temporarily expose input value. Use with caution.
  public get matchRulesInput() {
    return this._matchRules;
  }

  // support_rules - computed: true, optional: true, required: false
  private _supportRules?: string; 
  public get supportRules() {
    return this.getStringAttribute('support_rules');
  }
  public set supportRules(value: string) {
    this._supportRules = value;
  }
  public resetSupportRules() {
    this._supportRules = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get supportRulesInput() {
    return this._supportRules;
  }
}
export interface EventPipelineProcessorsGrokParser {
  /**
  * The grok rules of the parser.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok EventPipeline#grok}
  */
  readonly grok: EventPipelineProcessorsGrokParserGrok;
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * List of sample events used to test the grok parser. At most 5 samples. Omit it for no samples; an empty list isn't accepted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples EventPipeline#samples}
  */
  readonly samples?: string[];
  /**
  * Name of the event attribute to parse. Defaults to `"message"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source EventPipeline#source}
  */
  readonly source?: string;
}

export function eventPipelineProcessorsGrokParserToTerraform(struct?: EventPipelineProcessorsGrokParser | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    grok: eventPipelineProcessorsGrokParserGrokToTerraform(struct!.grok),
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    samples: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.samples),
    source: cdktn.stringToTerraform(struct!.source),
  }
}


export function eventPipelineProcessorsGrokParserToHclTerraform(struct?: EventPipelineProcessorsGrokParser | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    grok: {
      value: eventPipelineProcessorsGrokParserGrokToHclTerraform(struct!.grok),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsGrokParserGrok",
    },
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    samples: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.samples),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsGrokParserOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsGrokParser | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._grok?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.grok = this._grok?.internalValue;
    }
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._samples !== undefined) {
      hasAnyValues = true;
      internalValueResult.samples = this._samples;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsGrokParser | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._grok.internalValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._samples = undefined;
      this._source = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._grok.internalValue = value.grok;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._samples = value.samples;
      this._source = value.source;
    }
  }

  // grok - computed: false, optional: false, required: true
  private _grok = new EventPipelineProcessorsGrokParserGrokOutputReference(this, "grok");
  public get grok() {
    return this._grok;
  }
  public putGrok(value: EventPipelineProcessorsGrokParserGrok) {
    this._grok.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get grokInput() {
    return this._grok.internalValue;
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // samples - computed: false, optional: true, required: false
  private _samples?: string[]; 
  public get samples() {
    return this.getListAttribute('samples');
  }
  public set samples(value: string[]) {
    this._samples = value;
  }
  public resetSamples() {
    this._samples = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplesInput() {
    return this._samples;
  }

  // source - computed: true, optional: true, required: false
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  public resetSource() {
    this._source = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }
}
export interface EventPipelineProcessorsLookupProcessor {
  /**
  * Value to set the target attribute to if the source value is not found in the mapping table.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup EventPipeline#default_lookup}
  */
  readonly defaultLookup?: string;
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table EventPipeline#lookup_table}
  */
  readonly lookupTable: string[];
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Source attribute used to perform the lookup.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source EventPipeline#source}
  */
  readonly source: string;
  /**
  * Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
}

export function eventPipelineProcessorsLookupProcessorToTerraform(struct?: EventPipelineProcessorsLookupProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default_lookup: cdktn.stringToTerraform(struct!.defaultLookup),
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    lookup_table: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.lookupTable),
    name: cdktn.stringToTerraform(struct!.name),
    source: cdktn.stringToTerraform(struct!.source),
    target: cdktn.stringToTerraform(struct!.target),
  }
}


export function eventPipelineProcessorsLookupProcessorToHclTerraform(struct?: EventPipelineProcessorsLookupProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default_lookup: {
      value: cdktn.stringToHclTerraform(struct!.defaultLookup),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    lookup_table: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.lookupTable),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsLookupProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsLookupProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._defaultLookup !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultLookup = this._defaultLookup;
    }
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._lookupTable !== undefined) {
      hasAnyValues = true;
      internalValueResult.lookupTable = this._lookupTable;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsLookupProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._defaultLookup = undefined;
      this._isEnabled = undefined;
      this._lookupTable = undefined;
      this._name = undefined;
      this._source = undefined;
      this._target = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._defaultLookup = value.defaultLookup;
      this._isEnabled = value.isEnabled;
      this._lookupTable = value.lookupTable;
      this._name = value.name;
      this._source = value.source;
      this._target = value.target;
    }
  }

  // default_lookup - computed: false, optional: true, required: false
  private _defaultLookup?: string; 
  public get defaultLookup() {
    return this.getStringAttribute('default_lookup');
  }
  public set defaultLookup(value: string) {
    this._defaultLookup = value;
  }
  public resetDefaultLookup() {
    this._defaultLookup = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultLookupInput() {
    return this._defaultLookup;
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // lookup_table - computed: false, optional: false, required: true
  private _lookupTable?: string[]; 
  public get lookupTable() {
    return this.getListAttribute('lookup_table');
  }
  public set lookupTable(value: string[]) {
    this._lookupTable = value;
  }
  // Temporarily expose input value. Use with caution.
  public get lookupTableInput() {
    return this._lookupTable;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // source - computed: false, optional: false, required: true
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }
}
export interface EventPipelineProcessorsReferenceTableLookupProcessor {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the Reference Table that maps source values to target values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table EventPipeline#lookup_enrichment_table}
  */
  readonly lookupEnrichmentTable: string;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Source attribute used to perform the lookup.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source EventPipeline#source}
  */
  readonly source: string;
  /**
  * Name of the attribute that contains the corresponding value from the Reference Table.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
}

export function eventPipelineProcessorsReferenceTableLookupProcessorToTerraform(struct?: EventPipelineProcessorsReferenceTableLookupProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    lookup_enrichment_table: cdktn.stringToTerraform(struct!.lookupEnrichmentTable),
    name: cdktn.stringToTerraform(struct!.name),
    source: cdktn.stringToTerraform(struct!.source),
    target: cdktn.stringToTerraform(struct!.target),
  }
}


export function eventPipelineProcessorsReferenceTableLookupProcessorToHclTerraform(struct?: EventPipelineProcessorsReferenceTableLookupProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    lookup_enrichment_table: {
      value: cdktn.stringToHclTerraform(struct!.lookupEnrichmentTable),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsReferenceTableLookupProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsReferenceTableLookupProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._lookupEnrichmentTable !== undefined) {
      hasAnyValues = true;
      internalValueResult.lookupEnrichmentTable = this._lookupEnrichmentTable;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsReferenceTableLookupProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._lookupEnrichmentTable = undefined;
      this._name = undefined;
      this._source = undefined;
      this._target = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._lookupEnrichmentTable = value.lookupEnrichmentTable;
      this._name = value.name;
      this._source = value.source;
      this._target = value.target;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // lookup_enrichment_table - computed: false, optional: false, required: true
  private _lookupEnrichmentTable?: string; 
  public get lookupEnrichmentTable() {
    return this.getStringAttribute('lookup_enrichment_table');
  }
  public set lookupEnrichmentTable(value: string) {
    this._lookupEnrichmentTable = value;
  }
  // Temporarily expose input value. Use with caution.
  public get lookupEnrichmentTableInput() {
    return this._lookupEnrichmentTable;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // source - computed: false, optional: false, required: true
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }
}
export interface EventPipelineProcessorsServiceRemapper {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * List of source attributes, in order of precedence.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources EventPipeline#sources}
  */
  readonly sources: string[];
}

export function eventPipelineProcessorsServiceRemapperToTerraform(struct?: EventPipelineProcessorsServiceRemapper | cdktn.IResolvable): any {
  return eventPipelineProcessorsDateRemapperToTerraform(struct);
}

export function eventPipelineProcessorsServiceRemapperToHclTerraform(struct?: EventPipelineProcessorsServiceRemapper | cdktn.IResolvable): any {
  return eventPipelineProcessorsDateRemapperToHclTerraform(struct);
}
export interface EventPipelineProcessorsStatusRemapper {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * List of source attributes, in order of precedence.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources EventPipeline#sources}
  */
  readonly sources: string[];
}

export function eventPipelineProcessorsStatusRemapperToTerraform(struct?: EventPipelineProcessorsStatusRemapper | cdktn.IResolvable): any {
  return eventPipelineProcessorsDateRemapperToTerraform(struct);
}

export function eventPipelineProcessorsStatusRemapperToHclTerraform(struct?: EventPipelineProcessorsStatusRemapper | cdktn.IResolvable): any {
  return eventPipelineProcessorsDateRemapperToHclTerraform(struct);
}
export interface EventPipelineProcessorsStringBuilderProcessor {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * If `true`, replaces all missing attributes in `template` with an empty string. If `false`, skips the operation when an attribute is missing. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing EventPipeline#is_replace_missing}
  */
  readonly isReplaceMissing?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * Name of the attribute that contains the result of the template.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target EventPipeline#target}
  */
  readonly target: string;
  /**
  * A formula with one or more attributes and raw text. At most 256 characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template EventPipeline#template}
  */
  readonly template: string;
}

export function eventPipelineProcessorsStringBuilderProcessorToTerraform(struct?: EventPipelineProcessorsStringBuilderProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    is_replace_missing: cdktn.booleanToTerraform(struct!.isReplaceMissing),
    name: cdktn.stringToTerraform(struct!.name),
    target: cdktn.stringToTerraform(struct!.target),
    template: cdktn.stringToTerraform(struct!.template),
  }
}


export function eventPipelineProcessorsStringBuilderProcessorToHclTerraform(struct?: EventPipelineProcessorsStringBuilderProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    is_replace_missing: {
      value: cdktn.booleanToHclTerraform(struct!.isReplaceMissing),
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
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    template: {
      value: cdktn.stringToHclTerraform(struct!.template),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsStringBuilderProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsStringBuilderProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._isReplaceMissing !== undefined) {
      hasAnyValues = true;
      internalValueResult.isReplaceMissing = this._isReplaceMissing;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    if (this._template !== undefined) {
      hasAnyValues = true;
      internalValueResult.template = this._template;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsStringBuilderProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._isReplaceMissing = undefined;
      this._name = undefined;
      this._target = undefined;
      this._template = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._isReplaceMissing = value.isReplaceMissing;
      this._name = value.name;
      this._target = value.target;
      this._template = value.template;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // is_replace_missing - computed: true, optional: true, required: false
  private _isReplaceMissing?: boolean | cdktn.IResolvable; 
  public get isReplaceMissing() {
    return this.getBooleanAttribute('is_replace_missing');
  }
  public set isReplaceMissing(value: boolean | cdktn.IResolvable) {
    this._isReplaceMissing = value;
  }
  public resetIsReplaceMissing() {
    this._isReplaceMissing = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isReplaceMissingInput() {
    return this._isReplaceMissing;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }

  // template - computed: false, optional: false, required: true
  private _template?: string; 
  public get template() {
    return this.getStringAttribute('template');
  }
  public set template(value: string) {
    this._template = value;
  }
  // Temporarily expose input value. Use with caution.
  public get templateInput() {
    return this._template;
  }
}
export interface EventPipelineProcessorsVrlProcessor {
  /**
  * Whether the processor is enabled. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled EventPipeline#is_enabled}
  */
  readonly isEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the processor. Omit it for no name; an empty string isn't accepted. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name EventPipeline#name}
  */
  readonly name?: string;
  /**
  * The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script EventPipeline#script}
  */
  readonly script: string;
}

export function eventPipelineProcessorsVrlProcessorToTerraform(struct?: EventPipelineProcessorsVrlProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    script: cdktn.stringToTerraform(struct!.script),
  }
}


export function eventPipelineProcessorsVrlProcessorToHclTerraform(struct?: EventPipelineProcessorsVrlProcessor | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    is_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.isEnabled),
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
    script: {
      value: cdktn.stringToHclTerraform(struct!.script),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsVrlProcessorOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): EventPipelineProcessorsVrlProcessor | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.isEnabled = this._isEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._script !== undefined) {
      hasAnyValues = true;
      internalValueResult.script = this._script;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessorsVrlProcessor | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isEnabled = undefined;
      this._name = undefined;
      this._script = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isEnabled = value.isEnabled;
      this._name = value.name;
      this._script = value.script;
    }
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // script - computed: false, optional: false, required: true
  private _script?: string; 
  public get script() {
    return this.getStringAttribute('script');
  }
  public set script(value: string) {
    this._script = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scriptInput() {
    return this._script;
  }
}
export interface EventPipelineProcessors {
  /**
  * Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#aggregation_key_processor EventPipeline#aggregation_key_processor}
  */
  readonly aggregationKeyProcessor?: EventPipelineProcessorsAggregationKeyProcessor;
  /**
  * Arithmetic processor, which stores the result of a formula over event attributes in a target attribute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#arithmetic_processor EventPipeline#arithmetic_processor}
  */
  readonly arithmeticProcessor?: EventPipelineProcessorsArithmeticProcessor;
  /**
  * Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#attribute_remapper EventPipeline#attribute_remapper}
  */
  readonly attributeRemapper?: EventPipelineProcessorsAttributeRemapper;
  /**
  * Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#category_processor EventPipeline#category_processor}
  */
  readonly categoryProcessor?: EventPipelineProcessorsCategoryProcessor;
  /**
  * Date remapper, which defines the event timestamp from one of the source attributes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#date_remapper EventPipeline#date_remapper}
  */
  readonly dateRemapper?: EventPipelineProcessorsDateRemapper;
  /**
  * Grok parser, which extracts attributes from a semi-structured text attribute using grok rules.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok_parser EventPipeline#grok_parser}
  */
  readonly grokParser?: EventPipelineProcessorsGrokParser;
  /**
  * Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_processor EventPipeline#lookup_processor}
  */
  readonly lookupProcessor?: EventPipelineProcessorsLookupProcessor;
  /**
  * Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#reference_table_lookup_processor EventPipeline#reference_table_lookup_processor}
  */
  readonly referenceTableLookupProcessor?: EventPipelineProcessorsReferenceTableLookupProcessor;
  /**
  * Service remapper, which defines the event service from one of the source attributes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#service_remapper EventPipeline#service_remapper}
  */
  readonly serviceRemapper?: EventPipelineProcessorsServiceRemapper;
  /**
  * Status remapper, which defines the event status from one of the source attributes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#status_remapper EventPipeline#status_remapper}
  */
  readonly statusRemapper?: EventPipelineProcessorsStatusRemapper;
  /**
  * String builder processor, which stores the result of a template over event attributes and raw text in a target attribute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#string_builder_processor EventPipeline#string_builder_processor}
  */
  readonly stringBuilderProcessor?: EventPipelineProcessorsStringBuilderProcessor;
  /**
  * VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#vrl_processor EventPipeline#vrl_processor}
  */
  readonly vrlProcessor?: EventPipelineProcessorsVrlProcessor;
}

export function eventPipelineProcessorsToTerraform(struct?: EventPipelineProcessors | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aggregation_key_processor: eventPipelineProcessorsAggregationKeyProcessorToTerraform(struct!.aggregationKeyProcessor),
    arithmetic_processor: eventPipelineProcessorsArithmeticProcessorToTerraform(struct!.arithmeticProcessor),
    attribute_remapper: eventPipelineProcessorsAttributeRemapperToTerraform(struct!.attributeRemapper),
    category_processor: eventPipelineProcessorsCategoryProcessorToTerraform(struct!.categoryProcessor),
    date_remapper: eventPipelineProcessorsDateRemapperToTerraform(struct!.dateRemapper),
    grok_parser: eventPipelineProcessorsGrokParserToTerraform(struct!.grokParser),
    lookup_processor: eventPipelineProcessorsLookupProcessorToTerraform(struct!.lookupProcessor),
    reference_table_lookup_processor: eventPipelineProcessorsReferenceTableLookupProcessorToTerraform(struct!.referenceTableLookupProcessor),
    service_remapper: eventPipelineProcessorsDateRemapperToTerraform(struct!.serviceRemapper),
    status_remapper: eventPipelineProcessorsDateRemapperToTerraform(struct!.statusRemapper),
    string_builder_processor: eventPipelineProcessorsStringBuilderProcessorToTerraform(struct!.stringBuilderProcessor),
    vrl_processor: eventPipelineProcessorsVrlProcessorToTerraform(struct!.vrlProcessor),
  }
}


export function eventPipelineProcessorsToHclTerraform(struct?: EventPipelineProcessors | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aggregation_key_processor: {
      value: eventPipelineProcessorsAggregationKeyProcessorToHclTerraform(struct!.aggregationKeyProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsAggregationKeyProcessor",
    },
    arithmetic_processor: {
      value: eventPipelineProcessorsArithmeticProcessorToHclTerraform(struct!.arithmeticProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsArithmeticProcessor",
    },
    attribute_remapper: {
      value: eventPipelineProcessorsAttributeRemapperToHclTerraform(struct!.attributeRemapper),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsAttributeRemapper",
    },
    category_processor: {
      value: eventPipelineProcessorsCategoryProcessorToHclTerraform(struct!.categoryProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsCategoryProcessor",
    },
    date_remapper: {
      value: eventPipelineProcessorsDateRemapperToHclTerraform(struct!.dateRemapper),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsDateRemapper",
    },
    grok_parser: {
      value: eventPipelineProcessorsGrokParserToHclTerraform(struct!.grokParser),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsGrokParser",
    },
    lookup_processor: {
      value: eventPipelineProcessorsLookupProcessorToHclTerraform(struct!.lookupProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsLookupProcessor",
    },
    reference_table_lookup_processor: {
      value: eventPipelineProcessorsReferenceTableLookupProcessorToHclTerraform(struct!.referenceTableLookupProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsReferenceTableLookupProcessor",
    },
    service_remapper: {
      value: eventPipelineProcessorsDateRemapperToHclTerraform(struct!.serviceRemapper),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsDateRemapper",
    },
    status_remapper: {
      value: eventPipelineProcessorsDateRemapperToHclTerraform(struct!.statusRemapper),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsDateRemapper",
    },
    string_builder_processor: {
      value: eventPipelineProcessorsStringBuilderProcessorToHclTerraform(struct!.stringBuilderProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsStringBuilderProcessor",
    },
    vrl_processor: {
      value: eventPipelineProcessorsVrlProcessorToHclTerraform(struct!.vrlProcessor),
      isBlock: true,
      type: "struct",
      storageClassType: "EventPipelineProcessorsVrlProcessor",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class EventPipelineProcessorsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): EventPipelineProcessors | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._aggregationKeyProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.aggregationKeyProcessor = this._aggregationKeyProcessor?.internalValue;
    }
    if (this._arithmeticProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.arithmeticProcessor = this._arithmeticProcessor?.internalValue;
    }
    if (this._attributeRemapper?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.attributeRemapper = this._attributeRemapper?.internalValue;
    }
    if (this._categoryProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.categoryProcessor = this._categoryProcessor?.internalValue;
    }
    if (this._dateRemapper?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dateRemapper = this._dateRemapper?.internalValue;
    }
    if (this._grokParser?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.grokParser = this._grokParser?.internalValue;
    }
    if (this._lookupProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.lookupProcessor = this._lookupProcessor?.internalValue;
    }
    if (this._referenceTableLookupProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.referenceTableLookupProcessor = this._referenceTableLookupProcessor?.internalValue;
    }
    if (this._serviceRemapper?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceRemapper = this._serviceRemapper?.internalValue;
    }
    if (this._statusRemapper?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.statusRemapper = this._statusRemapper?.internalValue;
    }
    if (this._stringBuilderProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.stringBuilderProcessor = this._stringBuilderProcessor?.internalValue;
    }
    if (this._vrlProcessor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.vrlProcessor = this._vrlProcessor?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: EventPipelineProcessors | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._aggregationKeyProcessor.internalValue = undefined;
      this._arithmeticProcessor.internalValue = undefined;
      this._attributeRemapper.internalValue = undefined;
      this._categoryProcessor.internalValue = undefined;
      this._dateRemapper.internalValue = undefined;
      this._grokParser.internalValue = undefined;
      this._lookupProcessor.internalValue = undefined;
      this._referenceTableLookupProcessor.internalValue = undefined;
      this._serviceRemapper.internalValue = undefined;
      this._statusRemapper.internalValue = undefined;
      this._stringBuilderProcessor.internalValue = undefined;
      this._vrlProcessor.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._aggregationKeyProcessor.internalValue = value.aggregationKeyProcessor;
      this._arithmeticProcessor.internalValue = value.arithmeticProcessor;
      this._attributeRemapper.internalValue = value.attributeRemapper;
      this._categoryProcessor.internalValue = value.categoryProcessor;
      this._dateRemapper.internalValue = value.dateRemapper;
      this._grokParser.internalValue = value.grokParser;
      this._lookupProcessor.internalValue = value.lookupProcessor;
      this._referenceTableLookupProcessor.internalValue = value.referenceTableLookupProcessor;
      this._serviceRemapper.internalValue = value.serviceRemapper;
      this._statusRemapper.internalValue = value.statusRemapper;
      this._stringBuilderProcessor.internalValue = value.stringBuilderProcessor;
      this._vrlProcessor.internalValue = value.vrlProcessor;
    }
  }

  // aggregation_key_processor - computed: false, optional: true, required: false
  private _aggregationKeyProcessor = new EventPipelineProcessorsAggregationKeyProcessorOutputReference(this, "aggregation_key_processor");
  public get aggregationKeyProcessor() {
    return this._aggregationKeyProcessor;
  }
  public putAggregationKeyProcessor(value: EventPipelineProcessorsAggregationKeyProcessor) {
    this._aggregationKeyProcessor.internalValue = value;
  }
  public resetAggregationKeyProcessor() {
    this._aggregationKeyProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aggregationKeyProcessorInput() {
    return this._aggregationKeyProcessor.internalValue;
  }

  // arithmetic_processor - computed: false, optional: true, required: false
  private _arithmeticProcessor = new EventPipelineProcessorsArithmeticProcessorOutputReference(this, "arithmetic_processor");
  public get arithmeticProcessor() {
    return this._arithmeticProcessor;
  }
  public putArithmeticProcessor(value: EventPipelineProcessorsArithmeticProcessor) {
    this._arithmeticProcessor.internalValue = value;
  }
  public resetArithmeticProcessor() {
    this._arithmeticProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get arithmeticProcessorInput() {
    return this._arithmeticProcessor.internalValue;
  }

  // attribute_remapper - computed: false, optional: true, required: false
  private _attributeRemapper = new EventPipelineProcessorsAttributeRemapperOutputReference(this, "attribute_remapper");
  public get attributeRemapper() {
    return this._attributeRemapper;
  }
  public putAttributeRemapper(value: EventPipelineProcessorsAttributeRemapper) {
    this._attributeRemapper.internalValue = value;
  }
  public resetAttributeRemapper() {
    this._attributeRemapper.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get attributeRemapperInput() {
    return this._attributeRemapper.internalValue;
  }

  // category_processor - computed: false, optional: true, required: false
  private _categoryProcessor = new EventPipelineProcessorsCategoryProcessorOutputReference(this, "category_processor");
  public get categoryProcessor() {
    return this._categoryProcessor;
  }
  public putCategoryProcessor(value: EventPipelineProcessorsCategoryProcessor) {
    this._categoryProcessor.internalValue = value;
  }
  public resetCategoryProcessor() {
    this._categoryProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get categoryProcessorInput() {
    return this._categoryProcessor.internalValue;
  }

  // date_remapper - computed: false, optional: true, required: false
  private _dateRemapper = new EventPipelineProcessorsDateRemapperOutputReference(this, "date_remapper");
  public get dateRemapper() {
    return this._dateRemapper;
  }
  public putDateRemapper(value: EventPipelineProcessorsDateRemapper) {
    this._dateRemapper.internalValue = value;
  }
  public resetDateRemapper() {
    this._dateRemapper.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dateRemapperInput() {
    return this._dateRemapper.internalValue;
  }

  // grok_parser - computed: false, optional: true, required: false
  private _grokParser = new EventPipelineProcessorsGrokParserOutputReference(this, "grok_parser");
  public get grokParser() {
    return this._grokParser;
  }
  public putGrokParser(value: EventPipelineProcessorsGrokParser) {
    this._grokParser.internalValue = value;
  }
  public resetGrokParser() {
    this._grokParser.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get grokParserInput() {
    return this._grokParser.internalValue;
  }

  // lookup_processor - computed: false, optional: true, required: false
  private _lookupProcessor = new EventPipelineProcessorsLookupProcessorOutputReference(this, "lookup_processor");
  public get lookupProcessor() {
    return this._lookupProcessor;
  }
  public putLookupProcessor(value: EventPipelineProcessorsLookupProcessor) {
    this._lookupProcessor.internalValue = value;
  }
  public resetLookupProcessor() {
    this._lookupProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get lookupProcessorInput() {
    return this._lookupProcessor.internalValue;
  }

  // reference_table_lookup_processor - computed: false, optional: true, required: false
  private _referenceTableLookupProcessor = new EventPipelineProcessorsReferenceTableLookupProcessorOutputReference(this, "reference_table_lookup_processor");
  public get referenceTableLookupProcessor() {
    return this._referenceTableLookupProcessor;
  }
  public putReferenceTableLookupProcessor(value: EventPipelineProcessorsReferenceTableLookupProcessor) {
    this._referenceTableLookupProcessor.internalValue = value;
  }
  public resetReferenceTableLookupProcessor() {
    this._referenceTableLookupProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get referenceTableLookupProcessorInput() {
    return this._referenceTableLookupProcessor.internalValue;
  }

  // service_remapper - computed: false, optional: true, required: false
  private _serviceRemapper = new EventPipelineProcessorsDateRemapperOutputReference(this, "service_remapper");
  public get serviceRemapper() {
    return this._serviceRemapper;
  }
  public putServiceRemapper(value: EventPipelineProcessorsServiceRemapper) {
    this._serviceRemapper.internalValue = value;
  }
  public resetServiceRemapper() {
    this._serviceRemapper.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceRemapperInput(): EventPipelineProcessorsServiceRemapper | cdktn.IResolvable | undefined {
    return this._serviceRemapper.internalValue;
  }

  // status_remapper - computed: false, optional: true, required: false
  private _statusRemapper = new EventPipelineProcessorsDateRemapperOutputReference(this, "status_remapper");
  public get statusRemapper() {
    return this._statusRemapper;
  }
  public putStatusRemapper(value: EventPipelineProcessorsStatusRemapper) {
    this._statusRemapper.internalValue = value;
  }
  public resetStatusRemapper() {
    this._statusRemapper.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusRemapperInput(): EventPipelineProcessorsStatusRemapper | cdktn.IResolvable | undefined {
    return this._statusRemapper.internalValue;
  }

  // string_builder_processor - computed: false, optional: true, required: false
  private _stringBuilderProcessor = new EventPipelineProcessorsStringBuilderProcessorOutputReference(this, "string_builder_processor");
  public get stringBuilderProcessor() {
    return this._stringBuilderProcessor;
  }
  public putStringBuilderProcessor(value: EventPipelineProcessorsStringBuilderProcessor) {
    this._stringBuilderProcessor.internalValue = value;
  }
  public resetStringBuilderProcessor() {
    this._stringBuilderProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stringBuilderProcessorInput() {
    return this._stringBuilderProcessor.internalValue;
  }

  // vrl_processor - computed: false, optional: true, required: false
  private _vrlProcessor = new EventPipelineProcessorsVrlProcessorOutputReference(this, "vrl_processor");
  public get vrlProcessor() {
    return this._vrlProcessor;
  }
  public putVrlProcessor(value: EventPipelineProcessorsVrlProcessor) {
    this._vrlProcessor.internalValue = value;
  }
  public resetVrlProcessor() {
    this._vrlProcessor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get vrlProcessorInput() {
    return this._vrlProcessor.internalValue;
  }
}

export class EventPipelineProcessorsList extends cdktn.ComplexList {
  public internalValue? : EventPipelineProcessors[] | cdktn.IResolvable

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
  public get(index: number): EventPipelineProcessorsOutputReference {
    return new EventPipelineProcessorsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline datadog_event_pipeline}
*/
export class EventPipeline extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_event_pipeline";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the EventPipeline to import
  * @param importFromId The id of the existing EventPipeline that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the EventPipeline to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_event_pipeline", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline datadog_event_pipeline} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options EventPipelineConfig
  */
  public constructor(scope: Construct, id: string, config: EventPipelineConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_event_pipeline',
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
    this._description = config.description;
    this._filter.internalValue = config.filter;
    this._isEnabled = config.isEnabled;
    this._name = config.name;
    this._processors.internalValue = config.processors;
    this._tags = config.tags;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // filter - computed: false, optional: true, required: false
  private _filter = new EventPipelineFilterOutputReference(this, "filter");
  public get filter() {
    return this._filter;
  }
  public putFilter(value: EventPipelineFilter) {
    this._filter.internalValue = value;
  }
  public resetFilter() {
    this._filter.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput() {
    return this._filter.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_enabled - computed: true, optional: true, required: false
  private _isEnabled?: boolean | cdktn.IResolvable; 
  public get isEnabled() {
    return this.getBooleanAttribute('is_enabled');
  }
  public set isEnabled(value: boolean | cdktn.IResolvable) {
    this._isEnabled = value;
  }
  public resetIsEnabled() {
    this._isEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isEnabledInput() {
    return this._isEnabled;
  }

  // is_read_only - computed: true, optional: false, required: false
  public get isReadOnly() {
    return this.getBooleanAttribute('is_read_only');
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

  // processors - computed: false, optional: true, required: false
  private _processors = new EventPipelineProcessorsList(this, "processors", false);
  public get processors() {
    return this._processors;
  }
  public putProcessors(value: EventPipelineProcessors[] | cdktn.IResolvable) {
    this._processors.internalValue = value;
  }
  public resetProcessors() {
    this._processors.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processorsInput() {
    return this._processors.internalValue;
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      description: cdktn.stringToTerraform(this._description),
      filter: eventPipelineFilterToTerraform(this._filter.internalValue),
      is_enabled: cdktn.booleanToTerraform(this._isEnabled),
      name: cdktn.stringToTerraform(this._name),
      processors: cdktn.listMapper(eventPipelineProcessorsToTerraform, false)(this._processors.internalValue),
      tags: cdktn.listMapper(cdktn.stringToTerraform, false)(this._tags),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      filter: {
        value: eventPipelineFilterToHclTerraform(this._filter.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "EventPipelineFilter",
      },
      is_enabled: {
        value: cdktn.booleanToHclTerraform(this._isEnabled),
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
      processors: {
        value: cdktn.listMapperHcl(eventPipelineProcessorsToHclTerraform, false)(this._processors.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "EventPipelineProcessorsList",
      },
      tags: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._tags),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
