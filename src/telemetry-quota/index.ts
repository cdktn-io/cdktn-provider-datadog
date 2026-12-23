/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface TelemetryQuotaConfig extends cdktn.TerraformMetaArguments {
  /**
  * The percentage of the limit above which all events are dropped. Must be greater than `sampling_threshold` when both are set. Removing it turns dropping off. Value must be between 1 and 150.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#dropping_threshold TelemetryQuota#dropping_threshold}
  */
  readonly droppingThreshold?: number;
  /**
  * Whether the quota is enforced. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#enabled TelemetryQuota#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#granularity TelemetryQuota#granularity}
  */
  readonly granularity: string;
  /**
  * The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#limit TelemetryQuota#limit}
  */
  readonly limit: number;
  /**
  * The name of the quota. At most 200 characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#name TelemetryQuota#name}
  */
  readonly name: string;
  /**
  * The usage percentages at which notifications are sent, and the targets that receive them. Updating this list replaces all of the quota's notification thresholds. At most 10 thresholds, each unique.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#notification_thresholds TelemetryQuota#notification_thresholds}
  */
  readonly notificationThresholds?: TelemetryQuotaNotificationThresholds[] | cdktn.IResolvable;
  /**
  * The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#origin TelemetryQuota#origin}
  */
  readonly origin: string;
  /**
  * The percentage of events to keep while the quota is sampling. Must be set together with `sampling_threshold`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 99.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_rate TelemetryQuota#sampling_rate}
  */
  readonly samplingRate?: number;
  /**
  * The percentage of the limit above which events are sampled. Must be set together with `sampling_rate`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 149.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_threshold TelemetryQuota#sampling_threshold}
  */
  readonly samplingThreshold?: number;
}
export interface TelemetryQuotaNotificationThresholds {
  /**
  * The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#targets TelemetryQuota#targets}
  */
  readonly targets: string[];
  /**
  * The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#threshold TelemetryQuota#threshold}
  */
  readonly threshold: number;
}

export function telemetryQuotaNotificationThresholdsToTerraform(struct?: TelemetryQuotaNotificationThresholds | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    targets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.targets),
    threshold: cdktn.numberToTerraform(struct!.threshold),
  }
}


export function telemetryQuotaNotificationThresholdsToHclTerraform(struct?: TelemetryQuotaNotificationThresholds | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    targets: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.targets),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    threshold: {
      value: cdktn.numberToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class TelemetryQuotaNotificationThresholdsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): TelemetryQuotaNotificationThresholds | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._targets !== undefined) {
      hasAnyValues = true;
      internalValueResult.targets = this._targets;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: TelemetryQuotaNotificationThresholds | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._targets = undefined;
      this._threshold = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._targets = value.targets;
      this._threshold = value.threshold;
    }
  }

  // targets - computed: false, optional: false, required: true
  private _targets?: string[]; 
  public get targets() {
    return this.getListAttribute('targets');
  }
  public set targets(value: string[]) {
    this._targets = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetsInput() {
    return this._targets;
  }

  // threshold - computed: false, optional: false, required: true
  private _threshold?: number; 
  public get threshold() {
    return this.getNumberAttribute('threshold');
  }
  public set threshold(value: number) {
    this._threshold = value;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }
}

export class TelemetryQuotaNotificationThresholdsList extends cdktn.ComplexList {
  public internalValue? : TelemetryQuotaNotificationThresholds[] | cdktn.IResolvable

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
  public get(index: number): TelemetryQuotaNotificationThresholdsOutputReference {
    return new TelemetryQuotaNotificationThresholdsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota datadog_telemetry_quota}
*/
export class TelemetryQuota extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_telemetry_quota";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the TelemetryQuota to import
  * @param importFromId The id of the existing TelemetryQuota that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the TelemetryQuota to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_telemetry_quota", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota datadog_telemetry_quota} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options TelemetryQuotaConfig
  */
  public constructor(scope: Construct, id: string, config: TelemetryQuotaConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_telemetry_quota',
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
    this._droppingThreshold = config.droppingThreshold;
    this._enabled = config.enabled;
    this._granularity = config.granularity;
    this._limit = config.limit;
    this._name = config.name;
    this._notificationThresholds.internalValue = config.notificationThresholds;
    this._origin = config.origin;
    this._samplingRate = config.samplingRate;
    this._samplingThreshold = config.samplingThreshold;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // created_by - computed: true, optional: false, required: false
  public get createdBy() {
    return this.getStringAttribute('created_by');
  }

  // dropping_threshold - computed: false, optional: true, required: false
  private _droppingThreshold?: number; 
  public get droppingThreshold() {
    return this.getNumberAttribute('dropping_threshold');
  }
  public set droppingThreshold(value: number) {
    this._droppingThreshold = value;
  }
  public resetDroppingThreshold() {
    this._droppingThreshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get droppingThresholdInput() {
    return this._droppingThreshold;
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

  // granularity - computed: false, optional: false, required: true
  private _granularity?: string; 
  public get granularity() {
    return this.getStringAttribute('granularity');
  }
  public set granularity(value: string) {
    this._granularity = value;
  }
  // Temporarily expose input value. Use with caution.
  public get granularityInput() {
    return this._granularity;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // limit - computed: false, optional: false, required: true
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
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

  // notification_thresholds - computed: false, optional: true, required: false
  private _notificationThresholds = new TelemetryQuotaNotificationThresholdsList(this, "notification_thresholds", false);
  public get notificationThresholds() {
    return this._notificationThresholds;
  }
  public putNotificationThresholds(value: TelemetryQuotaNotificationThresholds[] | cdktn.IResolvable) {
    this._notificationThresholds.internalValue = value;
  }
  public resetNotificationThresholds() {
    this._notificationThresholds.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notificationThresholdsInput() {
    return this._notificationThresholds.internalValue;
  }

  // origin - computed: false, optional: false, required: true
  private _origin?: string; 
  public get origin() {
    return this.getStringAttribute('origin');
  }
  public set origin(value: string) {
    this._origin = value;
  }
  // Temporarily expose input value. Use with caution.
  public get originInput() {
    return this._origin;
  }

  // sampling_rate - computed: false, optional: true, required: false
  private _samplingRate?: number; 
  public get samplingRate() {
    return this.getNumberAttribute('sampling_rate');
  }
  public set samplingRate(value: number) {
    this._samplingRate = value;
  }
  public resetSamplingRate() {
    this._samplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingRateInput() {
    return this._samplingRate;
  }

  // sampling_threshold - computed: false, optional: true, required: false
  private _samplingThreshold?: number; 
  public get samplingThreshold() {
    return this.getNumberAttribute('sampling_threshold');
  }
  public set samplingThreshold(value: number) {
    this._samplingThreshold = value;
  }
  public resetSamplingThreshold() {
    this._samplingThreshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplingThresholdInput() {
    return this._samplingThreshold;
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      dropping_threshold: cdktn.numberToTerraform(this._droppingThreshold),
      enabled: cdktn.booleanToTerraform(this._enabled),
      granularity: cdktn.stringToTerraform(this._granularity),
      limit: cdktn.numberToTerraform(this._limit),
      name: cdktn.stringToTerraform(this._name),
      notification_thresholds: cdktn.listMapper(telemetryQuotaNotificationThresholdsToTerraform, false)(this._notificationThresholds.internalValue),
      origin: cdktn.stringToTerraform(this._origin),
      sampling_rate: cdktn.numberToTerraform(this._samplingRate),
      sampling_threshold: cdktn.numberToTerraform(this._samplingThreshold),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      dropping_threshold: {
        value: cdktn.numberToHclTerraform(this._droppingThreshold),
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
      granularity: {
        value: cdktn.stringToHclTerraform(this._granularity),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      limit: {
        value: cdktn.numberToHclTerraform(this._limit),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      notification_thresholds: {
        value: cdktn.listMapperHcl(telemetryQuotaNotificationThresholdsToHclTerraform, false)(this._notificationThresholds.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "TelemetryQuotaNotificationThresholdsList",
      },
      origin: {
        value: cdktn.stringToHclTerraform(this._origin),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sampling_rate: {
        value: cdktn.numberToHclTerraform(this._samplingRate),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      sampling_threshold: {
        value: cdktn.numberToHclTerraform(this._samplingThreshold),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
