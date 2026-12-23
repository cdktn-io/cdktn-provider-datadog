/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface RumRetentionFilterConfig extends cdktn.TerraformMetaArguments {
  /**
  * RUM application ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#application_id RumRetentionFilter#application_id}
  */
  readonly applicationId: string;
  /**
  * Cross-product sampling settings for the retention filter. Omitting the block, or leaving one of its fields unset, keeps the live value. A new retention filter starts with `trace_enabled = false` and `trace_sample_rate = 100`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#cross_product_sampling RumRetentionFilter#cross_product_sampling}
  */
  readonly crossProductSampling?: RumRetentionFilterCrossProductSampling;
  /**
  * Whether the retention filter is to be enabled. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#enabled RumRetentionFilter#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The type of RUM events to filter on.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#event_type RumRetentionFilter#event_type}
  */
  readonly eventType: string;
  /**
  * The name of a RUM retention filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#name RumRetentionFilter#name}
  */
  readonly name: string;
  /**
  * The Query string for a RUM retention filter. Defaults to `""`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#query RumRetentionFilter#query}
  */
  readonly query?: string;
  /**
  * The sample rate for a RUM retention filter, between 0.1 and 100. Supports one decimal place (for example, 50.5).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#sample_rate RumRetentionFilter#sample_rate}
  */
  readonly sampleRate: number;
}
export interface RumRetentionFilterCrossProductSampling {
  /**
  * Whether the cross-product retention filter for APM traces is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_enabled RumRetentionFilter#trace_enabled}
  */
  readonly traceEnabled?: boolean | cdktn.IResolvable;
  /**
  * The percentage of retained sessions with ingested traces whose traces are indexed. Supports up to two decimal places. Value must be between 0.000000 and 100.000000.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_sample_rate RumRetentionFilter#trace_sample_rate}
  */
  readonly traceSampleRate?: number;
}

export function rumRetentionFilterCrossProductSamplingToTerraform(struct?: RumRetentionFilterCrossProductSampling | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    trace_enabled: cdktn.booleanToTerraform(struct!.traceEnabled),
    trace_sample_rate: cdktn.numberToTerraform(struct!.traceSampleRate),
  }
}


export function rumRetentionFilterCrossProductSamplingToHclTerraform(struct?: RumRetentionFilterCrossProductSampling | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    trace_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.traceEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    trace_sample_rate: {
      value: cdktn.numberToHclTerraform(struct!.traceSampleRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RumRetentionFilterCrossProductSamplingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RumRetentionFilterCrossProductSampling | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._traceEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.traceEnabled = this._traceEnabled;
    }
    if (this._traceSampleRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.traceSampleRate = this._traceSampleRate;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RumRetentionFilterCrossProductSampling | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._traceEnabled = undefined;
      this._traceSampleRate = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._traceEnabled = value.traceEnabled;
      this._traceSampleRate = value.traceSampleRate;
    }
  }

  // session_replay_enabled - computed: true, optional: false, required: false
  public get sessionReplayEnabled() {
    return this.getBooleanAttribute('session_replay_enabled');
  }

  // session_replay_sample_rate - computed: true, optional: false, required: false
  public get sessionReplaySampleRate() {
    return this.getNumberAttribute('session_replay_sample_rate');
  }

  // trace_enabled - computed: true, optional: true, required: false
  private _traceEnabled?: boolean | cdktn.IResolvable; 
  public get traceEnabled() {
    return this.getBooleanAttribute('trace_enabled');
  }
  public set traceEnabled(value: boolean | cdktn.IResolvable) {
    this._traceEnabled = value;
  }
  public resetTraceEnabled() {
    this._traceEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get traceEnabledInput() {
    return this._traceEnabled;
  }

  // trace_sample_rate - computed: true, optional: true, required: false
  private _traceSampleRate?: number; 
  public get traceSampleRate() {
    return this.getNumberAttribute('trace_sample_rate');
  }
  public set traceSampleRate(value: number) {
    this._traceSampleRate = value;
  }
  public resetTraceSampleRate() {
    this._traceSampleRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get traceSampleRateInput() {
    return this._traceSampleRate;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter datadog_rum_retention_filter}
*/
export class RumRetentionFilter extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_rum_retention_filter";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a RumRetentionFilter resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the RumRetentionFilter to import
  * @param importFromId The id of the existing RumRetentionFilter that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the RumRetentionFilter to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_rum_retention_filter", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter datadog_rum_retention_filter} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options RumRetentionFilterConfig
  */
  public constructor(scope: Construct, id: string, config: RumRetentionFilterConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_rum_retention_filter',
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
    this._applicationId = config.applicationId;
    this._crossProductSampling.internalValue = config.crossProductSampling;
    this._enabled = config.enabled;
    this._eventType = config.eventType;
    this._name = config.name;
    this._query = config.query;
    this._sampleRate = config.sampleRate;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // application_id - computed: false, optional: false, required: true
  private _applicationId?: string; 
  public get applicationId() {
    return this.getStringAttribute('application_id');
  }
  public set applicationId(value: string) {
    this._applicationId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get applicationIdInput() {
    return this._applicationId;
  }

  // cross_product_sampling - computed: true, optional: true, required: false
  private _crossProductSampling = new RumRetentionFilterCrossProductSamplingOutputReference(this, "cross_product_sampling");
  public get crossProductSampling() {
    return this._crossProductSampling;
  }
  public putCrossProductSampling(value: RumRetentionFilterCrossProductSampling) {
    this._crossProductSampling.internalValue = value;
  }
  public resetCrossProductSampling() {
    this._crossProductSampling.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crossProductSamplingInput() {
    return this._crossProductSampling.internalValue;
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

  // event_type - computed: false, optional: false, required: true
  private _eventType?: string; 
  public get eventType() {
    return this.getStringAttribute('event_type');
  }
  public set eventType(value: string) {
    this._eventType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTypeInput() {
    return this._eventType;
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

  // sample_rate - computed: false, optional: false, required: true
  private _sampleRate?: number; 
  public get sampleRate() {
    return this.getNumberAttribute('sample_rate');
  }
  public set sampleRate(value: number) {
    this._sampleRate = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sampleRateInput() {
    return this._sampleRate;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      application_id: cdktn.stringToTerraform(this._applicationId),
      cross_product_sampling: rumRetentionFilterCrossProductSamplingToTerraform(this._crossProductSampling.internalValue),
      enabled: cdktn.booleanToTerraform(this._enabled),
      event_type: cdktn.stringToTerraform(this._eventType),
      name: cdktn.stringToTerraform(this._name),
      query: cdktn.stringToTerraform(this._query),
      sample_rate: cdktn.numberToTerraform(this._sampleRate),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      application_id: {
        value: cdktn.stringToHclTerraform(this._applicationId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cross_product_sampling: {
        value: rumRetentionFilterCrossProductSamplingToHclTerraform(this._crossProductSampling.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RumRetentionFilterCrossProductSampling",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      event_type: {
        value: cdktn.stringToHclTerraform(this._eventType),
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
      query: {
        value: cdktn.stringToHclTerraform(this._query),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sample_rate: {
        value: cdktn.numberToHclTerraform(this._sampleRate),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
