/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { observabilityPipelineConfigSourceAmazonS3AuthToTerraform,
observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform,
ObservabilityPipelineConfigSourceAmazonS3AuthList,
observabilityPipelineConfigSourceKafkaTlsToTerraform,
observabilityPipelineConfigSourceKafkaTlsToHclTerraform,
ObservabilityPipelineConfigSourceKafkaTlsList,
observabilityPipelineConfigSourceHttpClientTlsToTerraform,
observabilityPipelineConfigSourceHttpClientTlsToHclTerraform,
ObservabilityPipelineConfigSourceHttpClientTlsList,
observabilityPipelineConfigSourceGooglePubsubAuthToTerraform,
observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform,
observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToTerraform,
observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToHclTerraform,
ObservabilityPipelineConfigSourceGooglePubsubAuthList,
ObservabilityPipelineConfigSourceKafkaLibrdkafkaOptionList,
observabilityPipelineConfigSourceKafkaSaslToTerraform,
observabilityPipelineConfigSourceKafkaSaslToHclTerraform,
ObservabilityPipelineConfigSourceKafkaSaslList } from './structs800';
import { observabilityPipelineConfigProcessorGroupProcessorFilterToTerraform,
observabilityPipelineConfigProcessorGroupProcessorFilterToHclTerraform,
ObservabilityPipelineConfigProcessorGroupProcessorFilterList } from './structs400';
export interface ObservabilityPipelineConfigAnomalyDetection {
  /**
  * Whether anomaly detection is enabled for the pipeline.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#enabled ObservabilityPipeline#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function observabilityPipelineConfigAnomalyDetectionToTerraform(struct?: ObservabilityPipelineConfigAnomalyDetection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function observabilityPipelineConfigAnomalyDetectionToHclTerraform(struct?: ObservabilityPipelineConfigAnomalyDetection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class ObservabilityPipelineConfigAnomalyDetectionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigAnomalyDetection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigAnomalyDetection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

  // enabled - computed: false, optional: false, required: true
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }
}

export class ObservabilityPipelineConfigAnomalyDetectionList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigAnomalyDetection[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigAnomalyDetectionOutputReference {
    return new ObservabilityPipelineConfigAnomalyDetectionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearchAuth {
  /**
  * ARN of the role to assume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#assume_role ObservabilityPipeline#assume_role}
  */
  readonly assumeRole?: string;
  /**
  * AWS region override (if applicable).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#aws_region ObservabilityPipeline#aws_region}
  */
  readonly awsRegion?: string;
  /**
  * External ID for assumed role.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#external_id ObservabilityPipeline#external_id}
  */
  readonly externalId?: string;
  /**
  * Name of the environment variable or secret that holds the Amazon OpenSearch password (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * Session name for assumed role.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#session_name ObservabilityPipeline#session_name}
  */
  readonly sessionName?: string;
  /**
  * The authentication strategy to use (e.g. aws or basic).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#strategy ObservabilityPipeline#strategy}
  */
  readonly strategy: string;
  /**
  * Name of the environment variable or secret that holds the Amazon OpenSearch username (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    assume_role: cdktn.stringToTerraform(struct!.assumeRole),
    aws_region: cdktn.stringToTerraform(struct!.awsRegion),
    external_id: cdktn.stringToTerraform(struct!.externalId),
    password_key: cdktn.stringToTerraform(struct!.passwordKey),
    session_name: cdktn.stringToTerraform(struct!.sessionName),
    strategy: cdktn.stringToTerraform(struct!.strategy),
    username_key: cdktn.stringToTerraform(struct!.usernameKey),
  }
}


export function observabilityPipelineConfigDestinationAmazonOpensearchAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    assume_role: {
      value: cdktn.stringToHclTerraform(struct!.assumeRole),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    aws_region: {
      value: cdktn.stringToHclTerraform(struct!.awsRegion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    external_id: {
      value: cdktn.stringToHclTerraform(struct!.externalId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password_key: {
      value: cdktn.stringToHclTerraform(struct!.passwordKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    session_name: {
      value: cdktn.stringToHclTerraform(struct!.sessionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    strategy: {
      value: cdktn.stringToHclTerraform(struct!.strategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username_key: {
      value: cdktn.stringToHclTerraform(struct!.usernameKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonOpensearchAuthOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonOpensearchAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._assumeRole !== undefined) {
      hasAnyValues = true;
      internalValueResult.assumeRole = this._assumeRole;
    }
    if (this._awsRegion !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsRegion = this._awsRegion;
    }
    if (this._externalId !== undefined) {
      hasAnyValues = true;
      internalValueResult.externalId = this._externalId;
    }
    if (this._passwordKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordKey = this._passwordKey;
    }
    if (this._sessionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.sessionName = this._sessionName;
    }
    if (this._strategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.strategy = this._strategy;
    }
    if (this._usernameKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameKey = this._usernameKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonOpensearchAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._assumeRole = undefined;
      this._awsRegion = undefined;
      this._externalId = undefined;
      this._passwordKey = undefined;
      this._sessionName = undefined;
      this._strategy = undefined;
      this._usernameKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._assumeRole = value.assumeRole;
      this._awsRegion = value.awsRegion;
      this._externalId = value.externalId;
      this._passwordKey = value.passwordKey;
      this._sessionName = value.sessionName;
      this._strategy = value.strategy;
      this._usernameKey = value.usernameKey;
    }
  }

  // assume_role - computed: false, optional: true, required: false
  private _assumeRole?: string; 
  public get assumeRole() {
    return this.getStringAttribute('assume_role');
  }
  public set assumeRole(value: string) {
    this._assumeRole = value;
  }
  public resetAssumeRole() {
    this._assumeRole = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get assumeRoleInput() {
    return this._assumeRole;
  }

  // aws_region - computed: false, optional: true, required: false
  private _awsRegion?: string; 
  public get awsRegion() {
    return this.getStringAttribute('aws_region');
  }
  public set awsRegion(value: string) {
    this._awsRegion = value;
  }
  public resetAwsRegion() {
    this._awsRegion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsRegionInput() {
    return this._awsRegion;
  }

  // external_id - computed: false, optional: true, required: false
  private _externalId?: string; 
  public get externalId() {
    return this.getStringAttribute('external_id');
  }
  public set externalId(value: string) {
    this._externalId = value;
  }
  public resetExternalId() {
    this._externalId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get externalIdInput() {
    return this._externalId;
  }

  // password_key - computed: false, optional: true, required: false
  private _passwordKey?: string; 
  public get passwordKey() {
    return this.getStringAttribute('password_key');
  }
  public set passwordKey(value: string) {
    this._passwordKey = value;
  }
  public resetPasswordKey() {
    this._passwordKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordKeyInput() {
    return this._passwordKey;
  }

  // session_name - computed: false, optional: true, required: false
  private _sessionName?: string; 
  public get sessionName() {
    return this.getStringAttribute('session_name');
  }
  public set sessionName(value: string) {
    this._sessionName = value;
  }
  public resetSessionName() {
    this._sessionName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sessionNameInput() {
    return this._sessionName;
  }

  // strategy - computed: false, optional: false, required: true
  private _strategy?: string; 
  public get strategy() {
    return this.getStringAttribute('strategy');
  }
  public set strategy(value: string) {
    this._strategy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get strategyInput() {
    return this._strategy;
  }

  // username_key - computed: false, optional: true, required: false
  private _usernameKey?: string; 
  public get usernameKey() {
    return this.getStringAttribute('username_key');
  }
  public set usernameKey(value: string) {
    this._usernameKey = value;
  }
  public resetUsernameKey() {
    this._usernameKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameKeyInput() {
    return this._usernameKey;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonOpensearchAuthList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonOpensearchAuth[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonOpensearchAuthOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonOpensearchAuthOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearchBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearchBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAmazonOpensearchBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonOpensearchBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream {
  /**
  * The data stream dataset for your logs. This groups logs by their source or application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dataset ObservabilityPipeline#dataset}
  */
  readonly dataset?: string;
  /**
  * The data stream type for your logs. This determines how logs are categorized within the data stream.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dtype ObservabilityPipeline#dtype}
  */
  readonly dtype?: string;
  /**
  * The data stream namespace for your logs. This separates logs into different environments or domains.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#namespace ObservabilityPipeline#namespace}
  */
  readonly namespace?: string;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchDataStreamToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationOpensearchDataStreamToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonOpensearchDataStreamToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationOpensearchDataStreamToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonOpensearch {
  /**
  * The index or datastream to write logs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bulk_index ObservabilityPipeline#bulk_index}
  */
  readonly bulkIndex?: string;
  /**
  * Name of the environment variable or secret that holds the Amazon OpenSearch endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationAmazonOpensearchAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer[] | cdktn.IResolvable;
  /**
  * data_stream block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#data_stream ObservabilityPipeline#data_stream}
  */
  readonly dataStream?: ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonOpensearchToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bulk_index: cdktn.stringToTerraform(struct!.bulkIndex),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonOpensearchAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    data_stream: cdktn.listMapper(observabilityPipelineConfigDestinationOpensearchDataStreamToTerraform, true)(struct!.dataStream),
  }
}


export function observabilityPipelineConfigDestinationAmazonOpensearchToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonOpensearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bulk_index: {
      value: cdktn.stringToHclTerraform(struct!.bulkIndex),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonOpensearchAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonOpensearchAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    data_stream: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationOpensearchDataStreamToHclTerraform, true)(struct!.dataStream),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationOpensearchDataStreamList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonOpensearchOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonOpensearch | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bulkIndex !== undefined) {
      hasAnyValues = true;
      internalValueResult.bulkIndex = this._bulkIndex;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._dataStream?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataStream = this._dataStream?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonOpensearch | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bulkIndex = undefined;
      this._endpointUrlKey = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._dataStream.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bulkIndex = value.bulkIndex;
      this._endpointUrlKey = value.endpointUrlKey;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._dataStream.internalValue = value.dataStream;
    }
  }

  // bulk_index - computed: false, optional: true, required: false
  private _bulkIndex?: string; 
  public get bulkIndex() {
    return this.getStringAttribute('bulk_index');
  }
  public set bulkIndex(value: string) {
    this._bulkIndex = value;
  }
  public resetBulkIndex() {
    this._bulkIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bulkIndexInput() {
    return this._bulkIndex;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationAmazonOpensearchAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationAmazonOpensearchAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAmazonOpensearchBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // data_stream - computed: false, optional: true, required: false
  private _dataStream = new ObservabilityPipelineConfigDestinationOpensearchDataStreamList(this, "data_stream", false);
  public get dataStream() {
    return this._dataStream;
  }
  public putDataStream(value: ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream[] | cdktn.IResolvable) {
    this._dataStream.internalValue = value;
  }
  public resetDataStream() {
    this._dataStream.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataStreamInput(): ObservabilityPipelineConfigDestinationAmazonOpensearchDataStream[] | cdktn.IResolvable | undefined {
    return this._dataStream.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonOpensearchList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonOpensearch[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonOpensearchOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonOpensearchOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonS3Auth {
  /**
  * The Amazon Resource Name (ARN) of the role to assume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#assume_role ObservabilityPipeline#assume_role}
  */
  readonly assumeRole?: string;
  /**
  * A unique identifier for cross-account role assumption.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#external_id ObservabilityPipeline#external_id}
  */
  readonly externalId?: string;
  /**
  * A session identifier used for logging and tracing the assumed role session.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#session_name ObservabilityPipeline#session_name}
  */
  readonly sessionName?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3AuthToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Auth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3AuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Auth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3BufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3BufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3BufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3BufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3BufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3BufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3BufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3BufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3BufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3BufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3Buffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAmazonS3BufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAmazonS3BufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonS3BufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Buffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3BufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Buffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3Compression {
  /**
  * Compression algorithm. One of `gzip` or `zstd`. Valid values are `gzip`, `zstd`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level. Applies to `gzip` (1-9) and `zstd` (1-21).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level: number;
}

export function observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Compression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    algorithm: cdktn.stringToTerraform(struct!.algorithm),
    level: cdktn.numberToTerraform(struct!.level),
  }
}


export function observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Compression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    algorithm: {
      value: cdktn.stringToHclTerraform(struct!.algorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    level: {
      value: cdktn.numberToHclTerraform(struct!.level),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonS3CompressionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonS3Compression | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._algorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.algorithm = this._algorithm;
    }
    if (this._level !== undefined) {
      hasAnyValues = true;
      internalValueResult.level = this._level;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonS3Compression | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._algorithm = undefined;
      this._level = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._algorithm = value.algorithm;
      this._level = value.level;
    }
  }

  // algorithm - computed: false, optional: false, required: true
  private _algorithm?: string; 
  public get algorithm() {
    return this.getStringAttribute('algorithm');
  }
  public set algorithm(value: string) {
    this._algorithm = value;
  }
  // Temporarily expose input value. Use with caution.
  public get algorithmInput() {
    return this._algorithm;
  }

  // level - computed: false, optional: false, required: true
  private _level?: number; 
  public get level() {
    return this.getNumberAttribute('level');
  }
  public set level(value: number) {
    this._level = value;
  }
  // Temporarily expose input value. Use with caution.
  public get levelInput() {
    return this._level;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonS3CompressionList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonS3Compression[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonS3CompressionOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonS3CompressionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonS3 {
  /**
  * S3 bucket name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bucket ObservabilityPipeline#bucket}
  */
  readonly bucket: string;
  /**
  * Prefix for object keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_prefix ObservabilityPipeline#key_prefix}
  */
  readonly keyPrefix: string;
  /**
  * AWS region of the S3 bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#region ObservabilityPipeline#region}
  */
  readonly region: string;
  /**
  * The server-side encryption algorithm used when storing objects in S3. Valid values: `aws:kms`, `AES256`. Valid values are `aws:kms`, `AES256`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#server_side_encryption ObservabilityPipeline#server_side_encryption}
  */
  readonly serverSideEncryption?: string;
  /**
  * ID of the AWS KMS key to use for SSE-KMS encryption. Only applies when `server_side_encryption` is `aws:kms`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ssekms_key_id ObservabilityPipeline#ssekms_key_id}
  */
  readonly ssekmsKeyId?: string;
  /**
  * S3 storage class. Valid values are `STANDARD`, `REDUCED_REDUNDANCY`, `INTELLIGENT_TIERING`, `STANDARD_IA`, `EXPRESS_ONEZONE`, `ONEZONE_IA`, `GLACIER`, `GLACIER_IR`, `DEEP_ARCHIVE`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#storage_class ObservabilityPipeline#storage_class}
  */
  readonly storageClass: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationAmazonS3Auth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAmazonS3Buffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationAmazonS3Compression[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonS3ToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3 | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket: cdktn.stringToTerraform(struct!.bucket),
    key_prefix: cdktn.stringToTerraform(struct!.keyPrefix),
    region: cdktn.stringToTerraform(struct!.region),
    server_side_encryption: cdktn.stringToTerraform(struct!.serverSideEncryption),
    ssekms_key_id: cdktn.stringToTerraform(struct!.ssekmsKeyId),
    storage_class: cdktn.stringToTerraform(struct!.storageClass),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceAmazonS3AuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform, true)(struct!.compression),
  }
}


export function observabilityPipelineConfigDestinationAmazonS3ToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3 | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket: {
      value: cdktn.stringToHclTerraform(struct!.bucket),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_prefix: {
      value: cdktn.stringToHclTerraform(struct!.keyPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    server_side_encryption: {
      value: cdktn.stringToHclTerraform(struct!.serverSideEncryption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ssekms_key_id: {
      value: cdktn.stringToHclTerraform(struct!.ssekmsKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    storage_class: {
      value: cdktn.stringToHclTerraform(struct!.storageClass),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceAmazonS3AuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3CompressionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonS3OutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonS3 | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucket !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucket = this._bucket;
    }
    if (this._keyPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyPrefix = this._keyPrefix;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._serverSideEncryption !== undefined) {
      hasAnyValues = true;
      internalValueResult.serverSideEncryption = this._serverSideEncryption;
    }
    if (this._ssekmsKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.ssekmsKeyId = this._ssekmsKeyId;
    }
    if (this._storageClass !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageClass = this._storageClass;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonS3 | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucket = undefined;
      this._keyPrefix = undefined;
      this._region = undefined;
      this._serverSideEncryption = undefined;
      this._ssekmsKeyId = undefined;
      this._storageClass = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucket = value.bucket;
      this._keyPrefix = value.keyPrefix;
      this._region = value.region;
      this._serverSideEncryption = value.serverSideEncryption;
      this._ssekmsKeyId = value.ssekmsKeyId;
      this._storageClass = value.storageClass;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
    }
  }

  // bucket - computed: false, optional: false, required: true
  private _bucket?: string; 
  public get bucket() {
    return this.getStringAttribute('bucket');
  }
  public set bucket(value: string) {
    this._bucket = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketInput() {
    return this._bucket;
  }

  // key_prefix - computed: false, optional: false, required: true
  private _keyPrefix?: string; 
  public get keyPrefix() {
    return this.getStringAttribute('key_prefix');
  }
  public set keyPrefix(value: string) {
    this._keyPrefix = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyPrefixInput() {
    return this._keyPrefix;
  }

  // region - computed: false, optional: false, required: true
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // server_side_encryption - computed: false, optional: true, required: false
  private _serverSideEncryption?: string; 
  public get serverSideEncryption() {
    return this.getStringAttribute('server_side_encryption');
  }
  public set serverSideEncryption(value: string) {
    this._serverSideEncryption = value;
  }
  public resetServerSideEncryption() {
    this._serverSideEncryption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serverSideEncryptionInput() {
    return this._serverSideEncryption;
  }

  // ssekms_key_id - computed: false, optional: true, required: false
  private _ssekmsKeyId?: string; 
  public get ssekmsKeyId() {
    return this.getStringAttribute('ssekms_key_id');
  }
  public set ssekmsKeyId(value: string) {
    this._ssekmsKeyId = value;
  }
  public resetSsekmsKeyId() {
    this._ssekmsKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ssekmsKeyIdInput() {
    return this._ssekmsKeyId;
  }

  // storage_class - computed: false, optional: false, required: true
  private _storageClass?: string; 
  public get storageClass() {
    return this.getStringAttribute('storage_class');
  }
  public set storageClass(value: string) {
    this._storageClass = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageClassInput() {
    return this._storageClass;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceAmazonS3AuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationAmazonS3Auth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationAmazonS3Auth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAmazonS3Buffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAmazonS3Buffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationAmazonS3CompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationAmazonS3Compression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput() {
    return this._compression.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonS3List extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonS3[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonS3OutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonS3OutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericAuth {
  /**
  * The Amazon Resource Name (ARN) of the role to assume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#assume_role ObservabilityPipeline#assume_role}
  */
  readonly assumeRole?: string;
  /**
  * A unique identifier for cross-account role assumption.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#external_id ObservabilityPipeline#external_id}
  */
  readonly externalId?: string;
  /**
  * A session identifier used for logging and tracing the assumed role session.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#session_name ObservabilityPipeline#session_name}
  */
  readonly sessionName?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3GenericAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings {
  /**
  * Maximum batch size in bytes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#batch_size ObservabilityPipeline#batch_size}
  */
  readonly batchSize?: number;
  /**
  * Maximum number of seconds to wait before flushing the batch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#timeout_secs ObservabilityPipeline#timeout_secs}
  */
  readonly timeoutSecs?: number;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    batch_size: cdktn.numberToTerraform(struct!.batchSize),
    timeout_secs: cdktn.numberToTerraform(struct!.timeoutSecs),
  }
}


export function observabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    batch_size: {
      value: cdktn.numberToHclTerraform(struct!.batchSize),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    timeout_secs: {
      value: cdktn.numberToHclTerraform(struct!.timeoutSecs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._batchSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.batchSize = this._batchSize;
    }
    if (this._timeoutSecs !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutSecs = this._timeoutSecs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._batchSize = undefined;
      this._timeoutSecs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._batchSize = value.batchSize;
      this._timeoutSecs = value.timeoutSecs;
    }
  }

  // batch_size - computed: false, optional: true, required: false
  private _batchSize?: number; 
  public get batchSize() {
    return this.getNumberAttribute('batch_size');
  }
  public set batchSize(value: number) {
    this._batchSize = value;
  }
  public resetBatchSize() {
    this._batchSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get batchSizeInput() {
    return this._batchSize;
  }

  // timeout_secs - computed: false, optional: true, required: false
  private _timeoutSecs?: number; 
  public get timeoutSecs() {
    return this.getNumberAttribute('timeout_secs');
  }
  public set timeoutSecs(value: number) {
    this._timeoutSecs = value;
  }
  public resetTimeoutSecs() {
    this._timeoutSecs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutSecsInput() {
    return this._timeoutSecs;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAmazonS3GenericBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3GenericBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericCompression {
  /**
  * Compression algorithm. Valid values are `gzip`, `zstd`, `snappy`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level?: number;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonS3GenericCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding {
  /**
  * The encoding type. Valid values are `json`, `parquet`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#type ObservabilityPipeline#type}
  */
  readonly type: string;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericEncodingToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function observabilityPipelineConfigDestinationAmazonS3GenericEncodingToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._type = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._type = value.type;
    }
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

export class ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonS3Generic {
  /**
  * S3 bucket name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bucket ObservabilityPipeline#bucket}
  */
  readonly bucket: string;
  /**
  * Optional prefix for object keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_prefix ObservabilityPipeline#key_prefix}
  */
  readonly keyPrefix?: string;
  /**
  * AWS region of the S3 bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#region ObservabilityPipeline#region}
  */
  readonly region: string;
  /**
  * The server-side encryption algorithm used when storing objects in S3. Valid values: `aws:kms`, `AES256`. Valid values are `aws:kms`, `AES256`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#server_side_encryption ObservabilityPipeline#server_side_encryption}
  */
  readonly serverSideEncryption?: string;
  /**
  * ID of the AWS KMS key to use for SSE-KMS encryption. Only applies when `server_side_encryption` is `aws:kms`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ssekms_key_id ObservabilityPipeline#ssekms_key_id}
  */
  readonly ssekmsKeyId?: string;
  /**
  * S3 storage class. Valid values are `STANDARD`, `REDUCED_REDUNDANCY`, `INTELLIGENT_TIERING`, `STANDARD_IA`, `EXPRESS_ONEZONE`, `ONEZONE_IA`, `GLACIER`, `GLACIER_IR`, `DEEP_ARCHIVE`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#storage_class ObservabilityPipeline#storage_class}
  */
  readonly storageClass: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationAmazonS3GenericAuth[] | cdktn.IResolvable;
  /**
  * batch_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#batch_settings ObservabilityPipeline#batch_settings}
  */
  readonly batchSettings?: ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationAmazonS3GenericCompression[] | cdktn.IResolvable;
  /**
  * encoding block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding?: ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonS3GenericToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Generic | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket: cdktn.stringToTerraform(struct!.bucket),
    key_prefix: cdktn.stringToTerraform(struct!.keyPrefix),
    region: cdktn.stringToTerraform(struct!.region),
    server_side_encryption: cdktn.stringToTerraform(struct!.serverSideEncryption),
    ssekms_key_id: cdktn.stringToTerraform(struct!.ssekmsKeyId),
    storage_class: cdktn.stringToTerraform(struct!.storageClass),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceAmazonS3AuthToTerraform, true)(struct!.auth),
    batch_settings: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsToTerraform, true)(struct!.batchSettings),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseCompressionToTerraform, true)(struct!.compression),
    encoding: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3GenericEncodingToTerraform, true)(struct!.encoding),
  }
}


export function observabilityPipelineConfigDestinationAmazonS3GenericToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonS3Generic | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket: {
      value: cdktn.stringToHclTerraform(struct!.bucket),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_prefix: {
      value: cdktn.stringToHclTerraform(struct!.keyPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    server_side_encryption: {
      value: cdktn.stringToHclTerraform(struct!.serverSideEncryption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ssekms_key_id: {
      value: cdktn.stringToHclTerraform(struct!.ssekmsKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    storage_class: {
      value: cdktn.stringToHclTerraform(struct!.storageClass),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceAmazonS3AuthList",
    },
    batch_settings: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsToHclTerraform, true)(struct!.batchSettings),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseCompressionList",
    },
    encoding: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3GenericEncodingToHclTerraform, true)(struct!.encoding),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonS3GenericOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonS3Generic | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucket !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucket = this._bucket;
    }
    if (this._keyPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyPrefix = this._keyPrefix;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._serverSideEncryption !== undefined) {
      hasAnyValues = true;
      internalValueResult.serverSideEncryption = this._serverSideEncryption;
    }
    if (this._ssekmsKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.ssekmsKeyId = this._ssekmsKeyId;
    }
    if (this._storageClass !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageClass = this._storageClass;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._batchSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.batchSettings = this._batchSettings?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._encoding?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonS3Generic | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucket = undefined;
      this._keyPrefix = undefined;
      this._region = undefined;
      this._serverSideEncryption = undefined;
      this._ssekmsKeyId = undefined;
      this._storageClass = undefined;
      this._auth.internalValue = undefined;
      this._batchSettings.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._encoding.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucket = value.bucket;
      this._keyPrefix = value.keyPrefix;
      this._region = value.region;
      this._serverSideEncryption = value.serverSideEncryption;
      this._ssekmsKeyId = value.ssekmsKeyId;
      this._storageClass = value.storageClass;
      this._auth.internalValue = value.auth;
      this._batchSettings.internalValue = value.batchSettings;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._encoding.internalValue = value.encoding;
    }
  }

  // bucket - computed: false, optional: false, required: true
  private _bucket?: string; 
  public get bucket() {
    return this.getStringAttribute('bucket');
  }
  public set bucket(value: string) {
    this._bucket = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketInput() {
    return this._bucket;
  }

  // key_prefix - computed: false, optional: true, required: false
  private _keyPrefix?: string; 
  public get keyPrefix() {
    return this.getStringAttribute('key_prefix');
  }
  public set keyPrefix(value: string) {
    this._keyPrefix = value;
  }
  public resetKeyPrefix() {
    this._keyPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyPrefixInput() {
    return this._keyPrefix;
  }

  // region - computed: false, optional: false, required: true
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // server_side_encryption - computed: false, optional: true, required: false
  private _serverSideEncryption?: string; 
  public get serverSideEncryption() {
    return this.getStringAttribute('server_side_encryption');
  }
  public set serverSideEncryption(value: string) {
    this._serverSideEncryption = value;
  }
  public resetServerSideEncryption() {
    this._serverSideEncryption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serverSideEncryptionInput() {
    return this._serverSideEncryption;
  }

  // ssekms_key_id - computed: false, optional: true, required: false
  private _ssekmsKeyId?: string; 
  public get ssekmsKeyId() {
    return this.getStringAttribute('ssekms_key_id');
  }
  public set ssekmsKeyId(value: string) {
    this._ssekmsKeyId = value;
  }
  public resetSsekmsKeyId() {
    this._ssekmsKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ssekmsKeyIdInput() {
    return this._ssekmsKeyId;
  }

  // storage_class - computed: false, optional: false, required: true
  private _storageClass?: string; 
  public get storageClass() {
    return this.getStringAttribute('storage_class');
  }
  public set storageClass(value: string) {
    this._storageClass = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageClassInput() {
    return this._storageClass;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceAmazonS3AuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationAmazonS3GenericAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationAmazonS3GenericAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // batch_settings - computed: false, optional: true, required: false
  private _batchSettings = new ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettingsList(this, "batch_settings", false);
  public get batchSettings() {
    return this._batchSettings;
  }
  public putBatchSettings(value: ObservabilityPipelineConfigDestinationAmazonS3GenericBatchSettings[] | cdktn.IResolvable) {
    this._batchSettings.internalValue = value;
  }
  public resetBatchSettings() {
    this._batchSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get batchSettingsInput() {
    return this._batchSettings.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAmazonS3GenericBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationClickhouseCompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationAmazonS3GenericCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationAmazonS3GenericCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }

  // encoding - computed: false, optional: true, required: false
  private _encoding = new ObservabilityPipelineConfigDestinationAmazonS3GenericEncodingList(this, "encoding", false);
  public get encoding() {
    return this._encoding;
  }
  public putEncoding(value: ObservabilityPipelineConfigDestinationAmazonS3GenericEncoding[] | cdktn.IResolvable) {
    this._encoding.internalValue = value;
  }
  public resetEncoding() {
    this._encoding.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonS3GenericList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonS3Generic[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonS3GenericOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonS3GenericOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth {
  /**
  * The Amazon Resource Name (ARN) of the role to assume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#assume_role ObservabilityPipeline#assume_role}
  */
  readonly assumeRole?: string;
  /**
  * A unique identifier for cross-account role assumption.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#external_id ObservabilityPipeline#external_id}
  */
  readonly externalId?: string;
  /**
  * A session identifier used for logging and tracing the assumed role session.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#session_name ObservabilityPipeline#session_name}
  */
  readonly sessionName?: string;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAmazonSecurityLake {
  /**
  * Name of the Amazon S3 bucket in Security Lake (3-63 characters).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bucket ObservabilityPipeline#bucket}
  */
  readonly bucket: string;
  /**
  * Custom source name for the logs in Security Lake.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#custom_source_name ObservabilityPipeline#custom_source_name}
  */
  readonly customSourceName: string;
  /**
  * AWS region of the Security Lake bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#region ObservabilityPipeline#region}
  */
  readonly region: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAmazonSecurityLakeToTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLake | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket: cdktn.stringToTerraform(struct!.bucket),
    custom_source_name: cdktn.stringToTerraform(struct!.customSourceName),
    region: cdktn.stringToTerraform(struct!.region),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceAmazonS3AuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationAmazonSecurityLakeToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAmazonSecurityLake | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket: {
      value: cdktn.stringToHclTerraform(struct!.bucket),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_source_name: {
      value: cdktn.stringToHclTerraform(struct!.customSourceName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceAmazonS3AuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceAmazonS3AuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAmazonSecurityLakeOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAmazonSecurityLake | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucket !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucket = this._bucket;
    }
    if (this._customSourceName !== undefined) {
      hasAnyValues = true;
      internalValueResult.customSourceName = this._customSourceName;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAmazonSecurityLake | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucket = undefined;
      this._customSourceName = undefined;
      this._region = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucket = value.bucket;
      this._customSourceName = value.customSourceName;
      this._region = value.region;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // bucket - computed: false, optional: false, required: true
  private _bucket?: string; 
  public get bucket() {
    return this.getStringAttribute('bucket');
  }
  public set bucket(value: string) {
    this._bucket = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketInput() {
    return this._bucket;
  }

  // custom_source_name - computed: false, optional: false, required: true
  private _customSourceName?: string; 
  public get customSourceName() {
    return this.getStringAttribute('custom_source_name');
  }
  public set customSourceName(value: string) {
    this._customSourceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get customSourceNameInput() {
    return this._customSourceName;
  }

  // region - computed: false, optional: false, required: true
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceAmazonS3AuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationAmazonSecurityLakeAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAmazonSecurityLakeBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationAmazonSecurityLakeTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAmazonSecurityLakeList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAmazonSecurityLake[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAmazonSecurityLakeOutputReference {
    return new ObservabilityPipelineConfigDestinationAmazonSecurityLakeOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli {
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCliToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli | cdktn.IResolvable): any {
  return observabilityPipelineConfigProcessorGroupProcessorFilterToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCliToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli | cdktn.IResolvable): any {
  return observabilityPipelineConfigProcessorGroupProcessorFilterToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate {
  /**
  * The Microsoft Entra application (client) ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_client_id ObservabilityPipeline#azure_client_id}
  */
  readonly azureClientId: string;
  /**
  * The Microsoft Entra tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_tenant_id ObservabilityPipeline#azure_tenant_id}
  */
  readonly azureTenantId: string;
  /**
  * Name of the environment variable or secret that holds the password for the client certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#certificate_password_key ObservabilityPipeline#certificate_password_key}
  */
  readonly certificatePasswordKey?: string;
  /**
  * Path to the `.pfx` client certificate file on the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#certificate_path ObservabilityPipeline#certificate_path}
  */
  readonly certificatePath: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_client_id: cdktn.stringToTerraform(struct!.azureClientId),
    azure_tenant_id: cdktn.stringToTerraform(struct!.azureTenantId),
    certificate_password_key: cdktn.stringToTerraform(struct!.certificatePasswordKey),
    certificate_path: cdktn.stringToTerraform(struct!.certificatePath),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_client_id: {
      value: cdktn.stringToHclTerraform(struct!.azureClientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.azureTenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    certificate_password_key: {
      value: cdktn.stringToHclTerraform(struct!.certificatePasswordKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    certificate_path: {
      value: cdktn.stringToHclTerraform(struct!.certificatePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureClientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureClientId = this._azureClientId;
    }
    if (this._azureTenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureTenantId = this._azureTenantId;
    }
    if (this._certificatePasswordKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.certificatePasswordKey = this._certificatePasswordKey;
    }
    if (this._certificatePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.certificatePath = this._certificatePath;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._azureClientId = undefined;
      this._azureTenantId = undefined;
      this._certificatePasswordKey = undefined;
      this._certificatePath = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._azureClientId = value.azureClientId;
      this._azureTenantId = value.azureTenantId;
      this._certificatePasswordKey = value.certificatePasswordKey;
      this._certificatePath = value.certificatePath;
    }
  }

  // azure_client_id - computed: false, optional: false, required: true
  private _azureClientId?: string; 
  public get azureClientId() {
    return this.getStringAttribute('azure_client_id');
  }
  public set azureClientId(value: string) {
    this._azureClientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureClientIdInput() {
    return this._azureClientId;
  }

  // azure_tenant_id - computed: false, optional: false, required: true
  private _azureTenantId?: string; 
  public get azureTenantId() {
    return this.getStringAttribute('azure_tenant_id');
  }
  public set azureTenantId(value: string) {
    this._azureTenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureTenantIdInput() {
    return this._azureTenantId;
  }

  // certificate_password_key - computed: false, optional: true, required: false
  private _certificatePasswordKey?: string; 
  public get certificatePasswordKey() {
    return this.getStringAttribute('certificate_password_key');
  }
  public set certificatePasswordKey(value: string) {
    this._certificatePasswordKey = value;
  }
  public resetCertificatePasswordKey() {
    this._certificatePasswordKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get certificatePasswordKeyInput() {
    return this._certificatePasswordKey;
  }

  // certificate_path - computed: false, optional: false, required: true
  private _certificatePath?: string; 
  public get certificatePath() {
    return this.getStringAttribute('certificate_path');
  }
  public set certificatePath(value: string) {
    this._certificatePath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get certificatePathInput() {
    return this._certificatePath;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret {
  /**
  * The Microsoft Entra application (client) ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_client_id ObservabilityPipeline#azure_client_id}
  */
  readonly azureClientId: string;
  /**
  * Name of the environment variable or secret that holds the Microsoft Entra application client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_client_secret_key ObservabilityPipeline#azure_client_secret_key}
  */
  readonly azureClientSecretKey: string;
  /**
  * The Microsoft Entra tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_tenant_id ObservabilityPipeline#azure_tenant_id}
  */
  readonly azureTenantId: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_client_id: cdktn.stringToTerraform(struct!.azureClientId),
    azure_client_secret_key: cdktn.stringToTerraform(struct!.azureClientSecretKey),
    azure_tenant_id: cdktn.stringToTerraform(struct!.azureTenantId),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_client_id: {
      value: cdktn.stringToHclTerraform(struct!.azureClientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_client_secret_key: {
      value: cdktn.stringToHclTerraform(struct!.azureClientSecretKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.azureTenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureClientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureClientId = this._azureClientId;
    }
    if (this._azureClientSecretKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureClientSecretKey = this._azureClientSecretKey;
    }
    if (this._azureTenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureTenantId = this._azureTenantId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._azureClientId = undefined;
      this._azureClientSecretKey = undefined;
      this._azureTenantId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._azureClientId = value.azureClientId;
      this._azureClientSecretKey = value.azureClientSecretKey;
      this._azureTenantId = value.azureTenantId;
    }
  }

  // azure_client_id - computed: false, optional: false, required: true
  private _azureClientId?: string; 
  public get azureClientId() {
    return this.getStringAttribute('azure_client_id');
  }
  public set azureClientId(value: string) {
    this._azureClientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureClientIdInput() {
    return this._azureClientId;
  }

  // azure_client_secret_key - computed: false, optional: false, required: true
  private _azureClientSecretKey?: string; 
  public get azureClientSecretKey() {
    return this.getStringAttribute('azure_client_secret_key');
  }
  public set azureClientSecretKey(value: string) {
    this._azureClientSecretKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureClientSecretKeyInput() {
    return this._azureClientSecretKey;
  }

  // azure_tenant_id - computed: false, optional: false, required: true
  private _azureTenantId?: string; 
  public get azureTenantId() {
    return this.getStringAttribute('azure_tenant_id');
  }
  public set azureTenantId(value: string) {
    this._azureTenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureTenantIdInput() {
    return this._azureTenantId;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity {
  /**
  * The ID of the user-assigned managed identity. If omitted, the system-assigned managed identity is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#user_assigned_managed_identity_id ObservabilityPipeline#user_assigned_managed_identity_id}
  */
  readonly userAssignedManagedIdentityId?: string;
  /**
  * The type of the user-assigned managed identity ID. Valid values are `client_id`, `object_id`, and `resource_id`. Valid values are `client_id`, `object_id`, `resource_id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#user_assigned_managed_identity_id_type ObservabilityPipeline#user_assigned_managed_identity_id_type}
  */
  readonly userAssignedManagedIdentityIdType?: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    user_assigned_managed_identity_id: cdktn.stringToTerraform(struct!.userAssignedManagedIdentityId),
    user_assigned_managed_identity_id_type: cdktn.stringToTerraform(struct!.userAssignedManagedIdentityIdType),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    user_assigned_managed_identity_id: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedManagedIdentityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_managed_identity_id_type: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedManagedIdentityIdType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._userAssignedManagedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedManagedIdentityId = this._userAssignedManagedIdentityId;
    }
    if (this._userAssignedManagedIdentityIdType !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedManagedIdentityIdType = this._userAssignedManagedIdentityIdType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._userAssignedManagedIdentityId = undefined;
      this._userAssignedManagedIdentityIdType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._userAssignedManagedIdentityId = value.userAssignedManagedIdentityId;
      this._userAssignedManagedIdentityIdType = value.userAssignedManagedIdentityIdType;
    }
  }

  // user_assigned_managed_identity_id - computed: false, optional: true, required: false
  private _userAssignedManagedIdentityId?: string; 
  public get userAssignedManagedIdentityId() {
    return this.getStringAttribute('user_assigned_managed_identity_id');
  }
  public set userAssignedManagedIdentityId(value: string) {
    this._userAssignedManagedIdentityId = value;
  }
  public resetUserAssignedManagedIdentityId() {
    this._userAssignedManagedIdentityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedManagedIdentityIdInput() {
    return this._userAssignedManagedIdentityId;
  }

  // user_assigned_managed_identity_id_type - computed: false, optional: true, required: false
  private _userAssignedManagedIdentityIdType?: string; 
  public get userAssignedManagedIdentityIdType() {
    return this.getStringAttribute('user_assigned_managed_identity_id_type');
  }
  public set userAssignedManagedIdentityIdType(value: string) {
    this._userAssignedManagedIdentityIdType = value;
  }
  public resetUserAssignedManagedIdentityIdType() {
    this._userAssignedManagedIdentityIdType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedManagedIdentityIdTypeInput() {
    return this._userAssignedManagedIdentityIdType;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion {
  /**
  * The client ID of the Microsoft Entra application that trusts the managed identity.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_assertion_client_id ObservabilityPipeline#client_assertion_client_id}
  */
  readonly clientAssertionClientId: string;
  /**
  * The tenant ID of the Microsoft Entra application that trusts the managed identity.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_assertion_tenant_id ObservabilityPipeline#client_assertion_tenant_id}
  */
  readonly clientAssertionTenantId: string;
  /**
  * The ID of the user-assigned managed identity. If omitted, the system-assigned managed identity is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#user_assigned_managed_identity_id ObservabilityPipeline#user_assigned_managed_identity_id}
  */
  readonly userAssignedManagedIdentityId?: string;
  /**
  * The type of the user-assigned managed identity ID. Valid values are `client_id`, `object_id`, and `resource_id`. Valid values are `client_id`, `object_id`, `resource_id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#user_assigned_managed_identity_id_type ObservabilityPipeline#user_assigned_managed_identity_id_type}
  */
  readonly userAssignedManagedIdentityIdType?: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_assertion_client_id: cdktn.stringToTerraform(struct!.clientAssertionClientId),
    client_assertion_tenant_id: cdktn.stringToTerraform(struct!.clientAssertionTenantId),
    user_assigned_managed_identity_id: cdktn.stringToTerraform(struct!.userAssignedManagedIdentityId),
    user_assigned_managed_identity_id_type: cdktn.stringToTerraform(struct!.userAssignedManagedIdentityIdType),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_assertion_client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientAssertionClientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_assertion_tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.clientAssertionTenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_managed_identity_id: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedManagedIdentityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_managed_identity_id_type: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedManagedIdentityIdType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientAssertionClientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAssertionClientId = this._clientAssertionClientId;
    }
    if (this._clientAssertionTenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientAssertionTenantId = this._clientAssertionTenantId;
    }
    if (this._userAssignedManagedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedManagedIdentityId = this._userAssignedManagedIdentityId;
    }
    if (this._userAssignedManagedIdentityIdType !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedManagedIdentityIdType = this._userAssignedManagedIdentityIdType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientAssertionClientId = undefined;
      this._clientAssertionTenantId = undefined;
      this._userAssignedManagedIdentityId = undefined;
      this._userAssignedManagedIdentityIdType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientAssertionClientId = value.clientAssertionClientId;
      this._clientAssertionTenantId = value.clientAssertionTenantId;
      this._userAssignedManagedIdentityId = value.userAssignedManagedIdentityId;
      this._userAssignedManagedIdentityIdType = value.userAssignedManagedIdentityIdType;
    }
  }

  // client_assertion_client_id - computed: false, optional: false, required: true
  private _clientAssertionClientId?: string; 
  public get clientAssertionClientId() {
    return this.getStringAttribute('client_assertion_client_id');
  }
  public set clientAssertionClientId(value: string) {
    this._clientAssertionClientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAssertionClientIdInput() {
    return this._clientAssertionClientId;
  }

  // client_assertion_tenant_id - computed: false, optional: false, required: true
  private _clientAssertionTenantId?: string; 
  public get clientAssertionTenantId() {
    return this.getStringAttribute('client_assertion_tenant_id');
  }
  public set clientAssertionTenantId(value: string) {
    this._clientAssertionTenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientAssertionTenantIdInput() {
    return this._clientAssertionTenantId;
  }

  // user_assigned_managed_identity_id - computed: false, optional: true, required: false
  private _userAssignedManagedIdentityId?: string; 
  public get userAssignedManagedIdentityId() {
    return this.getStringAttribute('user_assigned_managed_identity_id');
  }
  public set userAssignedManagedIdentityId(value: string) {
    this._userAssignedManagedIdentityId = value;
  }
  public resetUserAssignedManagedIdentityId() {
    this._userAssignedManagedIdentityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedManagedIdentityIdInput() {
    return this._userAssignedManagedIdentityId;
  }

  // user_assigned_managed_identity_id_type - computed: false, optional: true, required: false
  private _userAssignedManagedIdentityIdType?: string; 
  public get userAssignedManagedIdentityIdType() {
    return this.getStringAttribute('user_assigned_managed_identity_id_type');
  }
  public set userAssignedManagedIdentityIdType(value: string) {
    this._userAssignedManagedIdentityIdType = value;
  }
  public resetUserAssignedManagedIdentityIdType() {
    this._userAssignedManagedIdentityIdType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedManagedIdentityIdTypeInput() {
    return this._userAssignedManagedIdentityIdType;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity {
  /**
  * The client ID of the Microsoft Entra application. If omitted, it is read from the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_id ObservabilityPipeline#client_id}
  */
  readonly clientId?: string;
  /**
  * The Microsoft Entra tenant ID. If omitted, it is read from the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tenant_id ObservabilityPipeline#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * Path to the federated token file. If omitted, it is read from the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#token_file_path ObservabilityPipeline#token_file_path}
  */
  readonly tokenFilePath?: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    token_file_path: cdktn.stringToTerraform(struct!.tokenFilePath),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_file_path: {
      value: cdktn.stringToHclTerraform(struct!.tokenFilePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._tokenFilePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenFilePath = this._tokenFilePath;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientId = undefined;
      this._tenantId = undefined;
      this._tokenFilePath = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientId = value.clientId;
      this._tenantId = value.tenantId;
      this._tokenFilePath = value.tokenFilePath;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // token_file_path - computed: false, optional: true, required: false
  private _tokenFilePath?: string; 
  public get tokenFilePath() {
    return this.getStringAttribute('token_file_path');
  }
  public set tokenFilePath(value: string) {
    this._tokenFilePath = value;
  }
  public resetTokenFilePath() {
    this._tokenFilePath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenFilePathInput() {
    return this._tokenFilePath;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerAuth {
  /**
  * azure_cli block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#azure_cli ObservabilityPipeline#azure_cli}
  */
  readonly azureCli?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli[] | cdktn.IResolvable;
  /**
  * client_certificate block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_certificate ObservabilityPipeline#client_certificate}
  */
  readonly clientCertificate?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate[] | cdktn.IResolvable;
  /**
  * client_secret block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_secret ObservabilityPipeline#client_secret}
  */
  readonly clientSecret?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret[] | cdktn.IResolvable;
  /**
  * managed_identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#managed_identity ObservabilityPipeline#managed_identity}
  */
  readonly managedIdentity?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity[] | cdktn.IResolvable;
  /**
  * managed_identity_client_assertion block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#managed_identity_client_assertion ObservabilityPipeline#managed_identity_client_assertion}
  */
  readonly managedIdentityClientAssertion?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion[] | cdktn.IResolvable;
  /**
  * workload_identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#workload_identity ObservabilityPipeline#workload_identity}
  */
  readonly workloadIdentity?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_cli: cdktn.listMapper(observabilityPipelineConfigProcessorGroupProcessorFilterToTerraform, true)(struct!.azureCli),
    client_certificate: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateToTerraform, true)(struct!.clientCertificate),
    client_secret: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretToTerraform, true)(struct!.clientSecret),
    managed_identity: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityToTerraform, true)(struct!.managedIdentity),
    managed_identity_client_assertion: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionToTerraform, true)(struct!.managedIdentityClientAssertion),
    workload_identity: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityToTerraform, true)(struct!.workloadIdentity),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_cli: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigProcessorGroupProcessorFilterToHclTerraform, true)(struct!.azureCli),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigProcessorGroupProcessorFilterList",
    },
    client_certificate: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateToHclTerraform, true)(struct!.clientCertificate),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateList",
    },
    client_secret: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretToHclTerraform, true)(struct!.clientSecret),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretList",
    },
    managed_identity: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityToHclTerraform, true)(struct!.managedIdentity),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityList",
    },
    managed_identity_client_assertion: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionToHclTerraform, true)(struct!.managedIdentityClientAssertion),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionList",
    },
    workload_identity: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityToHclTerraform, true)(struct!.workloadIdentity),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureCli?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureCli = this._azureCli?.internalValue;
    }
    if (this._clientCertificate?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientCertificate = this._clientCertificate?.internalValue;
    }
    if (this._clientSecret?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret?.internalValue;
    }
    if (this._managedIdentity?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.managedIdentity = this._managedIdentity?.internalValue;
    }
    if (this._managedIdentityClientAssertion?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.managedIdentityClientAssertion = this._managedIdentityClientAssertion?.internalValue;
    }
    if (this._workloadIdentity?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workloadIdentity = this._workloadIdentity?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._azureCli.internalValue = undefined;
      this._clientCertificate.internalValue = undefined;
      this._clientSecret.internalValue = undefined;
      this._managedIdentity.internalValue = undefined;
      this._managedIdentityClientAssertion.internalValue = undefined;
      this._workloadIdentity.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._azureCli.internalValue = value.azureCli;
      this._clientCertificate.internalValue = value.clientCertificate;
      this._clientSecret.internalValue = value.clientSecret;
      this._managedIdentity.internalValue = value.managedIdentity;
      this._managedIdentityClientAssertion.internalValue = value.managedIdentityClientAssertion;
      this._workloadIdentity.internalValue = value.workloadIdentity;
    }
  }

  // azure_cli - computed: false, optional: true, required: false
  private _azureCli = new ObservabilityPipelineConfigProcessorGroupProcessorFilterList(this, "azure_cli", false);
  public get azureCli() {
    return this._azureCli;
  }
  public putAzureCli(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli[] | cdktn.IResolvable) {
    this._azureCli.internalValue = value;
  }
  public resetAzureCli() {
    this._azureCli.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureCliInput(): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthAzureCli[] | cdktn.IResolvable | undefined {
    return this._azureCli.internalValue;
  }

  // client_certificate - computed: false, optional: true, required: false
  private _clientCertificate = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificateList(this, "client_certificate", false);
  public get clientCertificate() {
    return this._clientCertificate;
  }
  public putClientCertificate(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientCertificate[] | cdktn.IResolvable) {
    this._clientCertificate.internalValue = value;
  }
  public resetClientCertificate() {
    this._clientCertificate.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientCertificateInput() {
    return this._clientCertificate.internalValue;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecretList(this, "client_secret", false);
  public get clientSecret() {
    return this._clientSecret;
  }
  public putClientSecret(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthClientSecret[] | cdktn.IResolvable) {
    this._clientSecret.internalValue = value;
  }
  public resetClientSecret() {
    this._clientSecret.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret.internalValue;
  }

  // managed_identity - computed: false, optional: true, required: false
  private _managedIdentity = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityList(this, "managed_identity", false);
  public get managedIdentity() {
    return this._managedIdentity;
  }
  public putManagedIdentity(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentity[] | cdktn.IResolvable) {
    this._managedIdentity.internalValue = value;
  }
  public resetManagedIdentity() {
    this._managedIdentity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get managedIdentityInput() {
    return this._managedIdentity.internalValue;
  }

  // managed_identity_client_assertion - computed: false, optional: true, required: false
  private _managedIdentityClientAssertion = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertionList(this, "managed_identity_client_assertion", false);
  public get managedIdentityClientAssertion() {
    return this._managedIdentityClientAssertion;
  }
  public putManagedIdentityClientAssertion(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthManagedIdentityClientAssertion[] | cdktn.IResolvable) {
    this._managedIdentityClientAssertion.internalValue = value;
  }
  public resetManagedIdentityClientAssertion() {
    this._managedIdentityClientAssertion.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get managedIdentityClientAssertionInput() {
    return this._managedIdentityClientAssertion.internalValue;
  }

  // workload_identity - computed: false, optional: true, required: false
  private _workloadIdentity = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentityList(this, "workload_identity", false);
  public get workloadIdentity() {
    return this._workloadIdentity;
  }
  public putWorkloadIdentity(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuthWorkloadIdentity[] | cdktn.IResolvable) {
    this._workloadIdentity.internalValue = value;
  }
  public resetWorkloadIdentity() {
    this._workloadIdentity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workloadIdentityInput() {
    return this._workloadIdentity.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerAuthList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerAuth[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerAuthOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerBatch {
  /**
  * Maximum batch size in bytes. Value must be between 1 and 4000000.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_bytes ObservabilityPipeline#max_bytes}
  */
  readonly maxBytes?: number;
  /**
  * Maximum number of events per batch before it is flushed. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum number of seconds to wait before flushing a partial batch. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#timeout_secs ObservabilityPipeline#timeout_secs}
  */
  readonly timeoutSecs?: number;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBatchToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBatch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_bytes: cdktn.numberToTerraform(struct!.maxBytes),
    max_events: cdktn.numberToTerraform(struct!.maxEvents),
    timeout_secs: cdktn.numberToTerraform(struct!.timeoutSecs),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerBatchToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBatch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_bytes: {
      value: cdktn.numberToHclTerraform(struct!.maxBytes),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_events: {
      value: cdktn.numberToHclTerraform(struct!.maxEvents),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    timeout_secs: {
      value: cdktn.numberToHclTerraform(struct!.timeoutSecs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerBatchOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorerBatch | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxBytes !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxBytes = this._maxBytes;
    }
    if (this._maxEvents !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxEvents = this._maxEvents;
    }
    if (this._timeoutSecs !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutSecs = this._timeoutSecs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorerBatch | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxBytes = undefined;
      this._maxEvents = undefined;
      this._timeoutSecs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxBytes = value.maxBytes;
      this._maxEvents = value.maxEvents;
      this._timeoutSecs = value.timeoutSecs;
    }
  }

  // max_bytes - computed: false, optional: true, required: false
  private _maxBytes?: number; 
  public get maxBytes() {
    return this.getNumberAttribute('max_bytes');
  }
  public set maxBytes(value: number) {
    this._maxBytes = value;
  }
  public resetMaxBytes() {
    this._maxBytes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxBytesInput() {
    return this._maxBytes;
  }

  // max_events - computed: false, optional: true, required: false
  private _maxEvents?: number; 
  public get maxEvents() {
    return this.getNumberAttribute('max_events');
  }
  public set maxEvents(value: number) {
    this._maxEvents = value;
  }
  public resetMaxEvents() {
    this._maxEvents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxEventsInput() {
    return this._maxEvents;
  }

  // timeout_secs - computed: false, optional: true, required: false
  private _timeoutSecs?: number; 
  public get timeoutSecs() {
    return this.getNumberAttribute('timeout_secs');
  }
  public set timeoutSecs(value: number) {
    this._timeoutSecs = value;
  }
  public resetTimeoutSecs() {
    this._timeoutSecs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutSecsInput() {
    return this._timeoutSecs;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerBatchList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorerBatch[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerBatchOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerBatchOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAzureDataExplorerBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureDataExplorerBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorerCompression {
  /**
  * Compression algorithm. Must be `gzip`. Valid values are `gzip`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Gzip compression level (1-9). Value must be between 1 and 9.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level: number;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureDataExplorerCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorerCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureDataExplorer {
  /**
  * The name of the Azure Data Explorer database to ingest into. Supports template syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#database ObservabilityPipeline#database}
  */
  readonly database: string;
  /**
  * Name of the environment variable or secret that holds the Azure Data Explorer ingestion endpoint URL. Defaults to `DESTINATION_AZURE_DATA_EXPLORER_INGESTION_ENDPOINT`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ingestion_endpoint_key ObservabilityPipeline#ingestion_endpoint_key}
  */
  readonly ingestionEndpointKey?: string;
  /**
  * The name of a pre-created ingestion mapping on the table used to map incoming events to columns. Supports template syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#mapping_reference ObservabilityPipeline#mapping_reference}
  */
  readonly mappingReference?: string;
  /**
  * The name of the Azure Data Explorer table to ingest into. Supports template syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#table ObservabilityPipeline#table}
  */
  readonly table: string;
  /**
  * The OAuth scope requested when acquiring an access token for Azure Data Explorer. Defaults to `https://kusto.kusto.windows.net/.default`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#token_scope ObservabilityPipeline#token_scope}
  */
  readonly tokenScope?: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationAzureDataExplorerAuth[] | cdktn.IResolvable;
  /**
  * batch block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#batch ObservabilityPipeline#batch}
  */
  readonly batch?: ObservabilityPipelineConfigDestinationAzureDataExplorerBatch[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationAzureDataExplorerCompression[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAzureDataExplorerToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    database: cdktn.stringToTerraform(struct!.database),
    ingestion_endpoint_key: cdktn.stringToTerraform(struct!.ingestionEndpointKey),
    mapping_reference: cdktn.stringToTerraform(struct!.mappingReference),
    table: cdktn.stringToTerraform(struct!.table),
    token_scope: cdktn.stringToTerraform(struct!.tokenScope),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerAuthToTerraform, true)(struct!.auth),
    batch: cdktn.listMapper(observabilityPipelineConfigDestinationAzureDataExplorerBatchToTerraform, true)(struct!.batch),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform, true)(struct!.compression),
  }
}


export function observabilityPipelineConfigDestinationAzureDataExplorerToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureDataExplorer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    database: {
      value: cdktn.stringToHclTerraform(struct!.database),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ingestion_endpoint_key: {
      value: cdktn.stringToHclTerraform(struct!.ingestionEndpointKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    mapping_reference: {
      value: cdktn.stringToHclTerraform(struct!.mappingReference),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table: {
      value: cdktn.stringToHclTerraform(struct!.table),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_scope: {
      value: cdktn.stringToHclTerraform(struct!.tokenScope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerAuthList",
    },
    batch: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAzureDataExplorerBatchToHclTerraform, true)(struct!.batch),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAzureDataExplorerBatchList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3CompressionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureDataExplorer | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._database !== undefined) {
      hasAnyValues = true;
      internalValueResult.database = this._database;
    }
    if (this._ingestionEndpointKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.ingestionEndpointKey = this._ingestionEndpointKey;
    }
    if (this._mappingReference !== undefined) {
      hasAnyValues = true;
      internalValueResult.mappingReference = this._mappingReference;
    }
    if (this._table !== undefined) {
      hasAnyValues = true;
      internalValueResult.table = this._table;
    }
    if (this._tokenScope !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenScope = this._tokenScope;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._batch?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.batch = this._batch?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureDataExplorer | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._database = undefined;
      this._ingestionEndpointKey = undefined;
      this._mappingReference = undefined;
      this._table = undefined;
      this._tokenScope = undefined;
      this._auth.internalValue = undefined;
      this._batch.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._database = value.database;
      this._ingestionEndpointKey = value.ingestionEndpointKey;
      this._mappingReference = value.mappingReference;
      this._table = value.table;
      this._tokenScope = value.tokenScope;
      this._auth.internalValue = value.auth;
      this._batch.internalValue = value.batch;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
    }
  }

  // database - computed: false, optional: false, required: true
  private _database?: string; 
  public get database() {
    return this.getStringAttribute('database');
  }
  public set database(value: string) {
    this._database = value;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseInput() {
    return this._database;
  }

  // ingestion_endpoint_key - computed: false, optional: true, required: false
  private _ingestionEndpointKey?: string; 
  public get ingestionEndpointKey() {
    return this.getStringAttribute('ingestion_endpoint_key');
  }
  public set ingestionEndpointKey(value: string) {
    this._ingestionEndpointKey = value;
  }
  public resetIngestionEndpointKey() {
    this._ingestionEndpointKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ingestionEndpointKeyInput() {
    return this._ingestionEndpointKey;
  }

  // mapping_reference - computed: false, optional: true, required: false
  private _mappingReference?: string; 
  public get mappingReference() {
    return this.getStringAttribute('mapping_reference');
  }
  public set mappingReference(value: string) {
    this._mappingReference = value;
  }
  public resetMappingReference() {
    this._mappingReference = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mappingReferenceInput() {
    return this._mappingReference;
  }

  // table - computed: false, optional: false, required: true
  private _table?: string; 
  public get table() {
    return this.getStringAttribute('table');
  }
  public set table(value: string) {
    this._table = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableInput() {
    return this._table;
  }

  // token_scope - computed: false, optional: true, required: false
  private _tokenScope?: string; 
  public get tokenScope() {
    return this.getStringAttribute('token_scope');
  }
  public set tokenScope(value: string) {
    this._tokenScope = value;
  }
  public resetTokenScope() {
    this._tokenScope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenScopeInput() {
    return this._tokenScope;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationAzureDataExplorerAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationAzureDataExplorerAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth.internalValue;
  }

  // batch - computed: false, optional: true, required: false
  private _batch = new ObservabilityPipelineConfigDestinationAzureDataExplorerBatchList(this, "batch", false);
  public get batch() {
    return this._batch;
  }
  public putBatch(value: ObservabilityPipelineConfigDestinationAzureDataExplorerBatch[] | cdktn.IResolvable) {
    this._batch.internalValue = value;
  }
  public resetBatch() {
    this._batch.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get batchInput() {
    return this._batch.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAzureDataExplorerBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationAmazonS3CompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationAzureDataExplorerCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationAzureDataExplorerCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAzureDataExplorerList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureDataExplorer[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureDataExplorerOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureDataExplorerOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationAzureStorageBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAzureStorageBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureStorageBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureStorageBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationAzureStorageBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureStorageBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureStorageBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationAzureStorageBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationAzureStorageBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAzureStorageBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureStorageBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureStorageCompression {
  /**
  * Compression algorithm. One of `gzip` or `zstd`. Valid values are `gzip`, `zstd`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level. Applies to `gzip` (1-9) and `zstd` (1-21).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level: number;
}

export function observabilityPipelineConfigDestinationAzureStorageCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationAzureStorageCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorageCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationAzureStorage {
  /**
  * Optional prefix for blobs written to the container.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#blob_prefix ObservabilityPipeline#blob_prefix}
  */
  readonly blobPrefix?: string;
  /**
  * Name of the environment variable or secret that holds the Azure Storage connection string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#connection_string_key ObservabilityPipeline#connection_string_key}
  */
  readonly connectionStringKey?: string;
  /**
  * The name of the Azure Blob Storage container to store logs in.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#container_name ObservabilityPipeline#container_name}
  */
  readonly containerName: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationAzureStorageBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationAzureStorageCompression[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationAzureStorageToTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    blob_prefix: cdktn.stringToTerraform(struct!.blobPrefix),
    connection_string_key: cdktn.stringToTerraform(struct!.connectionStringKey),
    container_name: cdktn.stringToTerraform(struct!.containerName),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform, true)(struct!.compression),
  }
}


export function observabilityPipelineConfigDestinationAzureStorageToHclTerraform(struct?: ObservabilityPipelineConfigDestinationAzureStorage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    blob_prefix: {
      value: cdktn.stringToHclTerraform(struct!.blobPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    connection_string_key: {
      value: cdktn.stringToHclTerraform(struct!.connectionStringKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    container_name: {
      value: cdktn.stringToHclTerraform(struct!.containerName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3CompressionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationAzureStorageOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationAzureStorage | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._blobPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.blobPrefix = this._blobPrefix;
    }
    if (this._connectionStringKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.connectionStringKey = this._connectionStringKey;
    }
    if (this._containerName !== undefined) {
      hasAnyValues = true;
      internalValueResult.containerName = this._containerName;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationAzureStorage | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._blobPrefix = undefined;
      this._connectionStringKey = undefined;
      this._containerName = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._blobPrefix = value.blobPrefix;
      this._connectionStringKey = value.connectionStringKey;
      this._containerName = value.containerName;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
    }
  }

  // blob_prefix - computed: false, optional: true, required: false
  private _blobPrefix?: string; 
  public get blobPrefix() {
    return this.getStringAttribute('blob_prefix');
  }
  public set blobPrefix(value: string) {
    this._blobPrefix = value;
  }
  public resetBlobPrefix() {
    this._blobPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get blobPrefixInput() {
    return this._blobPrefix;
  }

  // connection_string_key - computed: false, optional: true, required: false
  private _connectionStringKey?: string; 
  public get connectionStringKey() {
    return this.getStringAttribute('connection_string_key');
  }
  public set connectionStringKey(value: string) {
    this._connectionStringKey = value;
  }
  public resetConnectionStringKey() {
    this._connectionStringKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get connectionStringKeyInput() {
    return this._connectionStringKey;
  }

  // container_name - computed: false, optional: false, required: true
  private _containerName?: string; 
  public get containerName() {
    return this.getStringAttribute('container_name');
  }
  public set containerName(value: string) {
    this._containerName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get containerNameInput() {
    return this._containerName;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationAzureStorageBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationAzureStorageBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationAmazonS3CompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationAzureStorageCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationAzureStorageCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationAzureStorageList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationAzureStorage[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationAzureStorageOutputReference {
    return new ObservabilityPipelineConfigDestinationAzureStorageOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationClickhouseAuth {
  /**
  * Name of the environment variable or secret that holds the ClickHouse password. Defaults to `DESTINATION_CLICKHOUSE_PASSWORD`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * Authentication strategy. Must be `basic`. Valid values are `basic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#strategy ObservabilityPipeline#strategy}
  */
  readonly strategy: string;
  /**
  * Name of the environment variable or secret that holds the ClickHouse username. Defaults to `DESTINATION_CLICKHOUSE_USERNAME`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
}

export function observabilityPipelineConfigDestinationClickhouseAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password_key: cdktn.stringToTerraform(struct!.passwordKey),
    strategy: cdktn.stringToTerraform(struct!.strategy),
    username_key: cdktn.stringToTerraform(struct!.usernameKey),
  }
}


export function observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password_key: {
      value: cdktn.stringToHclTerraform(struct!.passwordKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    strategy: {
      value: cdktn.stringToHclTerraform(struct!.strategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username_key: {
      value: cdktn.stringToHclTerraform(struct!.usernameKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationClickhouseAuthOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationClickhouseAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._passwordKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordKey = this._passwordKey;
    }
    if (this._strategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.strategy = this._strategy;
    }
    if (this._usernameKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameKey = this._usernameKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationClickhouseAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._passwordKey = undefined;
      this._strategy = undefined;
      this._usernameKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._passwordKey = value.passwordKey;
      this._strategy = value.strategy;
      this._usernameKey = value.usernameKey;
    }
  }

  // password_key - computed: false, optional: true, required: false
  private _passwordKey?: string; 
  public get passwordKey() {
    return this.getStringAttribute('password_key');
  }
  public set passwordKey(value: string) {
    this._passwordKey = value;
  }
  public resetPasswordKey() {
    this._passwordKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordKeyInput() {
    return this._passwordKey;
  }

  // strategy - computed: false, optional: false, required: true
  private _strategy?: string; 
  public get strategy() {
    return this.getStringAttribute('strategy');
  }
  public set strategy(value: string) {
    this._strategy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get strategyInput() {
    return this._strategy;
  }

  // username_key - computed: false, optional: true, required: false
  private _usernameKey?: string; 
  public get usernameKey() {
    return this.getStringAttribute('username_key');
  }
  public set usernameKey(value: string) {
    this._usernameKey = value;
  }
  public resetUsernameKey() {
    this._usernameKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameKeyInput() {
    return this._usernameKey;
  }
}

export class ObservabilityPipelineConfigDestinationClickhouseAuthList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationClickhouseAuth[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationClickhouseAuthOutputReference {
    return new ObservabilityPipelineConfigDestinationClickhouseAuthOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationClickhouseBatch {
  /**
  * Maximum number of events per batch. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum time in seconds before a partial batch is flushed. Value must be between 1 and 65535.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#timeout_secs ObservabilityPipeline#timeout_secs}
  */
  readonly timeoutSecs?: number;
}

export function observabilityPipelineConfigDestinationClickhouseBatchToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBatch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_events: cdktn.numberToTerraform(struct!.maxEvents),
    timeout_secs: cdktn.numberToTerraform(struct!.timeoutSecs),
  }
}


export function observabilityPipelineConfigDestinationClickhouseBatchToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBatch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_events: {
      value: cdktn.numberToHclTerraform(struct!.maxEvents),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    timeout_secs: {
      value: cdktn.numberToHclTerraform(struct!.timeoutSecs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationClickhouseBatchOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationClickhouseBatch | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxEvents !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxEvents = this._maxEvents;
    }
    if (this._timeoutSecs !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutSecs = this._timeoutSecs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationClickhouseBatch | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxEvents = undefined;
      this._timeoutSecs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxEvents = value.maxEvents;
      this._timeoutSecs = value.timeoutSecs;
    }
  }

  // max_events - computed: false, optional: true, required: false
  private _maxEvents?: number; 
  public get maxEvents() {
    return this.getNumberAttribute('max_events');
  }
  public set maxEvents(value: number) {
    this._maxEvents = value;
  }
  public resetMaxEvents() {
    this._maxEvents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxEventsInput() {
    return this._maxEvents;
  }

  // timeout_secs - computed: false, optional: true, required: false
  private _timeoutSecs?: number; 
  public get timeoutSecs() {
    return this.getNumberAttribute('timeout_secs');
  }
  public set timeoutSecs(value: number) {
    this._timeoutSecs = value;
  }
  public resetTimeoutSecs() {
    this._timeoutSecs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutSecsInput() {
    return this._timeoutSecs;
  }
}

export class ObservabilityPipelineConfigDestinationClickhouseBatchList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationClickhouseBatch[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationClickhouseBatchOutputReference {
    return new ObservabilityPipelineConfigDestinationClickhouseBatchOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationClickhouseBatchEncoding {
  /**
  * If `true`, allows null values for non-nullable fields in the ClickHouse schema. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#allow_nullable_fields ObservabilityPipeline#allow_nullable_fields}
  */
  readonly allowNullableFields?: boolean | cdktn.IResolvable;
  /**
  * Batch encoding codec. Must be `arrow_stream`. Valid values are `arrow_stream`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#codec ObservabilityPipeline#codec}
  */
  readonly codec: string;
}

export function observabilityPipelineConfigDestinationClickhouseBatchEncodingToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBatchEncoding | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allow_nullable_fields: cdktn.booleanToTerraform(struct!.allowNullableFields),
    codec: cdktn.stringToTerraform(struct!.codec),
  }
}


export function observabilityPipelineConfigDestinationClickhouseBatchEncodingToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBatchEncoding | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allow_nullable_fields: {
      value: cdktn.booleanToHclTerraform(struct!.allowNullableFields),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    codec: {
      value: cdktn.stringToHclTerraform(struct!.codec),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationClickhouseBatchEncodingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationClickhouseBatchEncoding | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowNullableFields !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowNullableFields = this._allowNullableFields;
    }
    if (this._codec !== undefined) {
      hasAnyValues = true;
      internalValueResult.codec = this._codec;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationClickhouseBatchEncoding | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowNullableFields = undefined;
      this._codec = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowNullableFields = value.allowNullableFields;
      this._codec = value.codec;
    }
  }

  // allow_nullable_fields - computed: false, optional: true, required: false
  private _allowNullableFields?: boolean | cdktn.IResolvable; 
  public get allowNullableFields() {
    return this.getBooleanAttribute('allow_nullable_fields');
  }
  public set allowNullableFields(value: boolean | cdktn.IResolvable) {
    this._allowNullableFields = value;
  }
  public resetAllowNullableFields() {
    this._allowNullableFields = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowNullableFieldsInput() {
    return this._allowNullableFields;
  }

  // codec - computed: false, optional: false, required: true
  private _codec?: string; 
  public get codec() {
    return this.getStringAttribute('codec');
  }
  public set codec(value: string) {
    this._codec = value;
  }
  // Temporarily expose input value. Use with caution.
  public get codecInput() {
    return this._codec;
  }
}

export class ObservabilityPipelineConfigDestinationClickhouseBatchEncodingList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationClickhouseBatchEncoding[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationClickhouseBatchEncodingOutputReference {
    return new ObservabilityPipelineConfigDestinationClickhouseBatchEncodingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationClickhouseBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationClickhouseBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationClickhouseBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationClickhouseBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationClickhouseBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationClickhouseBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationClickhouseBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationClickhouseBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationClickhouseBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationClickhouseBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationClickhouseBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationClickhouseCompression {
  /**
  * Compression algorithm. Valid values are `gzip` and `none`. Valid values are `gzip`, `none`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level (1–9). Only valid when `algorithm` is `gzip`. Value must be between 1 and 9.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level?: number;
}

export function observabilityPipelineConfigDestinationClickhouseCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseCompression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    algorithm: cdktn.stringToTerraform(struct!.algorithm),
    level: cdktn.numberToTerraform(struct!.level),
  }
}


export function observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseCompression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    algorithm: {
      value: cdktn.stringToHclTerraform(struct!.algorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    level: {
      value: cdktn.numberToHclTerraform(struct!.level),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationClickhouseCompressionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationClickhouseCompression | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._algorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.algorithm = this._algorithm;
    }
    if (this._level !== undefined) {
      hasAnyValues = true;
      internalValueResult.level = this._level;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationClickhouseCompression | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._algorithm = undefined;
      this._level = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._algorithm = value.algorithm;
      this._level = value.level;
    }
  }

  // algorithm - computed: false, optional: false, required: true
  private _algorithm?: string; 
  public get algorithm() {
    return this.getStringAttribute('algorithm');
  }
  public set algorithm(value: string) {
    this._algorithm = value;
  }
  // Temporarily expose input value. Use with caution.
  public get algorithmInput() {
    return this._algorithm;
  }

  // level - computed: false, optional: true, required: false
  private _level?: number; 
  public get level() {
    return this.getNumberAttribute('level');
  }
  public set level(value: number) {
    this._level = value;
  }
  public resetLevel() {
    this._level = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get levelInput() {
    return this._level;
  }
}

export class ObservabilityPipelineConfigDestinationClickhouseCompressionList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationClickhouseCompression[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationClickhouseCompressionOutputReference {
    return new ObservabilityPipelineConfigDestinationClickhouseCompressionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationClickhouseTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationClickhouseTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationClickhouseTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouseTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationClickhouse {
  /**
  * Optional name of the ClickHouse database to write to. When omitted, the user's default database is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#database ObservabilityPipeline#database}
  */
  readonly database?: string;
  /**
  * If `true`, enables flexible DateTime parsing on the server side.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#date_time_best_effort ObservabilityPipeline#date_time_best_effort}
  */
  readonly dateTimeBestEffort?: boolean | cdktn.IResolvable;
  /**
  * Name of the environment variable or secret that holds the ClickHouse HTTP endpoint URL. Defaults to `DESTINATION_CLICKHOUSE_ENDPOINT_URL`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * Insert format for events. `json_each_row` maps event fields to columns by name. `json_as_object` and `json_as_string` insert each event into a single JSON or String column. `arrow_stream` batches events with Apache Arrow IPC streaming and requires `batch_encoding`. Valid values are `json_each_row`, `json_as_object`, `json_as_string`, `arrow_stream`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#format ObservabilityPipeline#format}
  */
  readonly format?: string;
  /**
  * If `true`, fields not present in the target table schema are dropped instead of causing insert errors. When unset, the ClickHouse server's own `input_format_skip_unknown_fields` setting applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#skip_unknown_fields ObservabilityPipeline#skip_unknown_fields}
  */
  readonly skipUnknownFields?: boolean | cdktn.IResolvable;
  /**
  * Target ClickHouse table name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#table ObservabilityPipeline#table}
  */
  readonly table: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationClickhouseAuth[] | cdktn.IResolvable;
  /**
  * batch block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#batch ObservabilityPipeline#batch}
  */
  readonly batch?: ObservabilityPipelineConfigDestinationClickhouseBatch[] | cdktn.IResolvable;
  /**
  * batch_encoding block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#batch_encoding ObservabilityPipeline#batch_encoding}
  */
  readonly batchEncoding?: ObservabilityPipelineConfigDestinationClickhouseBatchEncoding[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationClickhouseBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationClickhouseCompression[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationClickhouseTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationClickhouseToTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    database: cdktn.stringToTerraform(struct!.database),
    date_time_best_effort: cdktn.booleanToTerraform(struct!.dateTimeBestEffort),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    format: cdktn.stringToTerraform(struct!.format),
    skip_unknown_fields: cdktn.booleanToTerraform(struct!.skipUnknownFields),
    table: cdktn.stringToTerraform(struct!.table),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseAuthToTerraform, true)(struct!.auth),
    batch: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseBatchToTerraform, true)(struct!.batch),
    batch_encoding: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseBatchEncodingToTerraform, true)(struct!.batchEncoding),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseCompressionToTerraform, true)(struct!.compression),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationClickhouseToHclTerraform(struct?: ObservabilityPipelineConfigDestinationClickhouse | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    database: {
      value: cdktn.stringToHclTerraform(struct!.database),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    date_time_best_effort: {
      value: cdktn.booleanToHclTerraform(struct!.dateTimeBestEffort),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    format: {
      value: cdktn.stringToHclTerraform(struct!.format),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    skip_unknown_fields: {
      value: cdktn.booleanToHclTerraform(struct!.skipUnknownFields),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    table: {
      value: cdktn.stringToHclTerraform(struct!.table),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseAuthList",
    },
    batch: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseBatchToHclTerraform, true)(struct!.batch),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseBatchList",
    },
    batch_encoding: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseBatchEncodingToHclTerraform, true)(struct!.batchEncoding),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseBatchEncodingList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseCompressionList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationClickhouseOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationClickhouse | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._database !== undefined) {
      hasAnyValues = true;
      internalValueResult.database = this._database;
    }
    if (this._dateTimeBestEffort !== undefined) {
      hasAnyValues = true;
      internalValueResult.dateTimeBestEffort = this._dateTimeBestEffort;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._format !== undefined) {
      hasAnyValues = true;
      internalValueResult.format = this._format;
    }
    if (this._skipUnknownFields !== undefined) {
      hasAnyValues = true;
      internalValueResult.skipUnknownFields = this._skipUnknownFields;
    }
    if (this._table !== undefined) {
      hasAnyValues = true;
      internalValueResult.table = this._table;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._batch?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.batch = this._batch?.internalValue;
    }
    if (this._batchEncoding?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.batchEncoding = this._batchEncoding?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationClickhouse | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._database = undefined;
      this._dateTimeBestEffort = undefined;
      this._endpointUrlKey = undefined;
      this._format = undefined;
      this._skipUnknownFields = undefined;
      this._table = undefined;
      this._auth.internalValue = undefined;
      this._batch.internalValue = undefined;
      this._batchEncoding.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._database = value.database;
      this._dateTimeBestEffort = value.dateTimeBestEffort;
      this._endpointUrlKey = value.endpointUrlKey;
      this._format = value.format;
      this._skipUnknownFields = value.skipUnknownFields;
      this._table = value.table;
      this._auth.internalValue = value.auth;
      this._batch.internalValue = value.batch;
      this._batchEncoding.internalValue = value.batchEncoding;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._tls.internalValue = value.tls;
    }
  }

  // database - computed: false, optional: true, required: false
  private _database?: string; 
  public get database() {
    return this.getStringAttribute('database');
  }
  public set database(value: string) {
    this._database = value;
  }
  public resetDatabase() {
    this._database = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseInput() {
    return this._database;
  }

  // date_time_best_effort - computed: false, optional: true, required: false
  private _dateTimeBestEffort?: boolean | cdktn.IResolvable; 
  public get dateTimeBestEffort() {
    return this.getBooleanAttribute('date_time_best_effort');
  }
  public set dateTimeBestEffort(value: boolean | cdktn.IResolvable) {
    this._dateTimeBestEffort = value;
  }
  public resetDateTimeBestEffort() {
    this._dateTimeBestEffort = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dateTimeBestEffortInput() {
    return this._dateTimeBestEffort;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // format - computed: false, optional: true, required: false
  private _format?: string; 
  public get format() {
    return this.getStringAttribute('format');
  }
  public set format(value: string) {
    this._format = value;
  }
  public resetFormat() {
    this._format = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formatInput() {
    return this._format;
  }

  // skip_unknown_fields - computed: false, optional: true, required: false
  private _skipUnknownFields?: boolean | cdktn.IResolvable; 
  public get skipUnknownFields() {
    return this.getBooleanAttribute('skip_unknown_fields');
  }
  public set skipUnknownFields(value: boolean | cdktn.IResolvable) {
    this._skipUnknownFields = value;
  }
  public resetSkipUnknownFields() {
    this._skipUnknownFields = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get skipUnknownFieldsInput() {
    return this._skipUnknownFields;
  }

  // table - computed: false, optional: false, required: true
  private _table?: string; 
  public get table() {
    return this.getStringAttribute('table');
  }
  public set table(value: string) {
    this._table = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableInput() {
    return this._table;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationClickhouseAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationClickhouseAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth.internalValue;
  }

  // batch - computed: false, optional: true, required: false
  private _batch = new ObservabilityPipelineConfigDestinationClickhouseBatchList(this, "batch", false);
  public get batch() {
    return this._batch;
  }
  public putBatch(value: ObservabilityPipelineConfigDestinationClickhouseBatch[] | cdktn.IResolvable) {
    this._batch.internalValue = value;
  }
  public resetBatch() {
    this._batch.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get batchInput() {
    return this._batch.internalValue;
  }

  // batch_encoding - computed: false, optional: true, required: false
  private _batchEncoding = new ObservabilityPipelineConfigDestinationClickhouseBatchEncodingList(this, "batch_encoding", false);
  public get batchEncoding() {
    return this._batchEncoding;
  }
  public putBatchEncoding(value: ObservabilityPipelineConfigDestinationClickhouseBatchEncoding[] | cdktn.IResolvable) {
    this._batchEncoding.internalValue = value;
  }
  public resetBatchEncoding() {
    this._batchEncoding.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get batchEncodingInput() {
    return this._batchEncoding.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationClickhouseBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationClickhouseBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationClickhouseCompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationClickhouseCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput() {
    return this._compression.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationClickhouseTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationClickhouseTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationClickhouseList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationClickhouse[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationClickhouseOutputReference {
    return new ObservabilityPipelineConfigDestinationClickhouseOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationCloudPremBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationCloudPremBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCloudPremBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCloudPremBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationCloudPremBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCloudPremBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCloudPremBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationCloudPremBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationCloudPremBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationCloudPremBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCloudPremBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCloudPremTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
  /**
  * Server name to use for Server Name Indication (SNI) and to verify against the certificate presented by the remote host. Use this when the address you connect to doesn't match the certificate's Common Name or Subject Alternative Name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#server_name ObservabilityPipeline#server_name}
  */
  readonly serverName?: string;
}

export function observabilityPipelineConfigDestinationCloudPremTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCloudPremTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPremTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCloudPrem {
  /**
  * Name of the environment variable or secret that holds the endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationCloudPremBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationCloudPremTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationCloudPremToTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPrem | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceHttpClientTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationCloudPremToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCloudPrem | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceHttpClientTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceHttpClientTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationCloudPremOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationCloudPrem | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationCloudPrem | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._endpointUrlKey = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._endpointUrlKey = value.endpointUrlKey;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationCloudPremBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationCloudPremBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceHttpClientTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationCloudPremTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationCloudPremTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationCloudPremList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationCloudPrem[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationCloudPremOutputReference {
    return new ObservabilityPipelineConfigDestinationCloudPremOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression {
  /**
  * Compression algorithm for log events.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level?: number;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem {
  /**
  * Encoding format for log events. Valid values are `json`, `raw_message`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding: string;
  /**
  * Name of the environment variable or secret that holds the endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * Name of the environment variable or secret that holds the authentication token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#token_key ObservabilityPipeline#token_key}
  */
  readonly tokenKey?: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemToTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    encoding: cdktn.stringToTerraform(struct!.encoding),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    token_key: cdktn.stringToTerraform(struct!.tokenKey),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseCompressionToTerraform, true)(struct!.compression),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationCrowdstrikeNextGenSiemToHclTerraform(struct?: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    encoding: {
      value: cdktn.stringToHclTerraform(struct!.encoding),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_key: {
      value: cdktn.stringToHclTerraform(struct!.tokenKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseCompressionList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._encoding !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._tokenKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenKey = this._tokenKey;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._encoding = undefined;
      this._endpointUrlKey = undefined;
      this._tokenKey = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._encoding = value.encoding;
      this._endpointUrlKey = value.endpointUrlKey;
      this._tokenKey = value.tokenKey;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._tls.internalValue = value.tls;
    }
  }

  // encoding - computed: false, optional: false, required: true
  private _encoding?: string; 
  public get encoding() {
    return this.getStringAttribute('encoding');
  }
  public set encoding(value: string) {
    this._encoding = value;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // token_key - computed: false, optional: true, required: false
  private _tokenKey?: string; 
  public get tokenKey() {
    return this.getStringAttribute('token_key');
  }
  public set tokenKey(value: string) {
    this._tokenKey = value;
  }
  public resetTokenKey() {
    this._tokenKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenKeyInput() {
    return this._tokenKey;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationClickhouseCompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiem[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemOutputReference {
    return new ObservabilityPipelineConfigDestinationCrowdstrikeNextGenSiemOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationDatabricksZerobusAuth {
  /**
  * The OAuth client ID used to authenticate with Databricks.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_id ObservabilityPipeline#client_id}
  */
  readonly clientId: string;
  /**
  * The name of the secret or environment variable holding the OAuth client secret. Defaults to `DESTINATION_DATABRICKS_ZEROBUS_OAUTH_CLIENT_SECRET`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_secret_key ObservabilityPipeline#client_secret_key}
  */
  readonly clientSecretKey?: string;
}

export function observabilityPipelineConfigDestinationDatabricksZerobusAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationDatabricksZerobusAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret_key: cdktn.stringToTerraform(struct!.clientSecretKey),
  }
}


export function observabilityPipelineConfigDestinationDatabricksZerobusAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatabricksZerobusAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_key: {
      value: cdktn.stringToHclTerraform(struct!.clientSecretKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationDatabricksZerobusAuthOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationDatabricksZerobusAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecretKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretKey = this._clientSecretKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationDatabricksZerobusAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientId = undefined;
      this._clientSecretKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientId = value.clientId;
      this._clientSecretKey = value.clientSecretKey;
    }
  }

  // client_id - computed: false, optional: false, required: true
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret_key - computed: false, optional: true, required: false
  private _clientSecretKey?: string; 
  public get clientSecretKey() {
    return this.getStringAttribute('client_secret_key');
  }
  public set clientSecretKey(value: string) {
    this._clientSecretKey = value;
  }
  public resetClientSecretKey() {
    this._clientSecretKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretKeyInput() {
    return this._clientSecretKey;
  }
}

export class ObservabilityPipelineConfigDestinationDatabricksZerobusAuthList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationDatabricksZerobusAuth[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationDatabricksZerobusAuthOutputReference {
    return new ObservabilityPipelineConfigDestinationDatabricksZerobusAuthOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationDatabricksZerobus {
  /**
  * The name of the secret or environment variable holding the Databricks Zerobus ingestion endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ingestion_endpoint_key ObservabilityPipeline#ingestion_endpoint_key}
  */
  readonly ingestionEndpointKey?: string;
  /**
  * The name of the Databricks table to ingest logs into.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#table_name ObservabilityPipeline#table_name}
  */
  readonly tableName: string;
  /**
  * The name of the secret or environment variable holding the Databricks Unity Catalog endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#unity_catalog_endpoint_key ObservabilityPipeline#unity_catalog_endpoint_key}
  */
  readonly unityCatalogEndpointKey?: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationDatabricksZerobusAuth[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatabricksZerobusToTerraform(struct?: ObservabilityPipelineConfigDestinationDatabricksZerobus | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    ingestion_endpoint_key: cdktn.stringToTerraform(struct!.ingestionEndpointKey),
    table_name: cdktn.stringToTerraform(struct!.tableName),
    unity_catalog_endpoint_key: cdktn.stringToTerraform(struct!.unityCatalogEndpointKey),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationDatabricksZerobusAuthToTerraform, true)(struct!.auth),
  }
}


export function observabilityPipelineConfigDestinationDatabricksZerobusToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatabricksZerobus | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    ingestion_endpoint_key: {
      value: cdktn.stringToHclTerraform(struct!.ingestionEndpointKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    unity_catalog_endpoint_key: {
      value: cdktn.stringToHclTerraform(struct!.unityCatalogEndpointKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationDatabricksZerobusAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationDatabricksZerobusAuthList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationDatabricksZerobusOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationDatabricksZerobus | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._ingestionEndpointKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.ingestionEndpointKey = this._ingestionEndpointKey;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    if (this._unityCatalogEndpointKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.unityCatalogEndpointKey = this._unityCatalogEndpointKey;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationDatabricksZerobus | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._ingestionEndpointKey = undefined;
      this._tableName = undefined;
      this._unityCatalogEndpointKey = undefined;
      this._auth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._ingestionEndpointKey = value.ingestionEndpointKey;
      this._tableName = value.tableName;
      this._unityCatalogEndpointKey = value.unityCatalogEndpointKey;
      this._auth.internalValue = value.auth;
    }
  }

  // ingestion_endpoint_key - computed: false, optional: true, required: false
  private _ingestionEndpointKey?: string; 
  public get ingestionEndpointKey() {
    return this.getStringAttribute('ingestion_endpoint_key');
  }
  public set ingestionEndpointKey(value: string) {
    this._ingestionEndpointKey = value;
  }
  public resetIngestionEndpointKey() {
    this._ingestionEndpointKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ingestionEndpointKeyInput() {
    return this._ingestionEndpointKey;
  }

  // table_name - computed: false, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }

  // unity_catalog_endpoint_key - computed: false, optional: true, required: false
  private _unityCatalogEndpointKey?: string; 
  public get unityCatalogEndpointKey() {
    return this.getStringAttribute('unity_catalog_endpoint_key');
  }
  public set unityCatalogEndpointKey(value: string) {
    this._unityCatalogEndpointKey = value;
  }
  public resetUnityCatalogEndpointKey() {
    this._unityCatalogEndpointKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unityCatalogEndpointKeyInput() {
    return this._unityCatalogEndpointKey;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationDatabricksZerobusAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationDatabricksZerobusAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput() {
    return this._auth.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationDatabricksZerobusList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationDatabricksZerobus[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationDatabricksZerobusOutputReference {
    return new ObservabilityPipelineConfigDestinationDatabricksZerobusOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationDatadogLogsBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationDatadogLogsBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogLogsRoutes {
  /**
  * Name of the environment variable or secret that stores the Datadog API key used by this route.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#api_key_key ObservabilityPipeline#api_key_key}
  */
  readonly apiKeyKey: string;
  /**
  * A Datadog search query that determines which logs are forwarded using this route.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#include ObservabilityPipeline#include}
  */
  readonly include: string;
  /**
  * A human-readable name for this route.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#name ObservabilityPipeline#name}
  */
  readonly name?: string;
  /**
  * Unique identifier for this route within the destination.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#route_id ObservabilityPipeline#route_id}
  */
  readonly routeId: string;
  /**
  * Datadog site where matching logs are sent (for example, `us1`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#site ObservabilityPipeline#site}
  */
  readonly site: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogLogsRoutesToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutes | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_key_key: cdktn.stringToTerraform(struct!.apiKeyKey),
    include: cdktn.stringToTerraform(struct!.include),
    name: cdktn.stringToTerraform(struct!.name),
    route_id: cdktn.stringToTerraform(struct!.routeId),
    site: cdktn.stringToTerraform(struct!.site),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
  }
}


export function observabilityPipelineConfigDestinationDatadogLogsRoutesToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogsRoutes | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_key_key: {
      value: cdktn.stringToHclTerraform(struct!.apiKeyKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    include: {
      value: cdktn.stringToHclTerraform(struct!.include),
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
    route_id: {
      value: cdktn.stringToHclTerraform(struct!.routeId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    site: {
      value: cdktn.stringToHclTerraform(struct!.site),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationDatadogLogsRoutesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationDatadogLogsRoutes | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiKeyKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiKeyKey = this._apiKeyKey;
    }
    if (this._include !== undefined) {
      hasAnyValues = true;
      internalValueResult.include = this._include;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._routeId !== undefined) {
      hasAnyValues = true;
      internalValueResult.routeId = this._routeId;
    }
    if (this._site !== undefined) {
      hasAnyValues = true;
      internalValueResult.site = this._site;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationDatadogLogsRoutes | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiKeyKey = undefined;
      this._include = undefined;
      this._name = undefined;
      this._routeId = undefined;
      this._site = undefined;
      this._buffer.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiKeyKey = value.apiKeyKey;
      this._include = value.include;
      this._name = value.name;
      this._routeId = value.routeId;
      this._site = value.site;
      this._buffer.internalValue = value.buffer;
    }
  }

  // api_key_key - computed: false, optional: false, required: true
  private _apiKeyKey?: string; 
  public get apiKeyKey() {
    return this.getStringAttribute('api_key_key');
  }
  public set apiKeyKey(value: string) {
    this._apiKeyKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyKeyInput() {
    return this._apiKeyKey;
  }

  // include - computed: false, optional: false, required: true
  private _include?: string; 
  public get include() {
    return this.getStringAttribute('include');
  }
  public set include(value: string) {
    this._include = value;
  }
  // Temporarily expose input value. Use with caution.
  public get includeInput() {
    return this._include;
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

  // route_id - computed: false, optional: false, required: true
  private _routeId?: string; 
  public get routeId() {
    return this.getStringAttribute('route_id');
  }
  public set routeId(value: string) {
    this._routeId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get routeIdInput() {
    return this._routeId;
  }

  // site - computed: false, optional: false, required: true
  private _site?: string; 
  public get site() {
    return this.getStringAttribute('site');
  }
  public set site(value: string) {
    this._site = value;
  }
  // Temporarily expose input value. Use with caution.
  public get siteInput() {
    return this._site;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationDatadogLogsRoutesBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationDatadogLogsRoutesList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationDatadogLogsRoutes[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationDatadogLogsRoutesOutputReference {
    return new ObservabilityPipelineConfigDestinationDatadogLogsRoutesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationDatadogLogs {
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationDatadogLogsBuffer[] | cdktn.IResolvable;
  /**
  * routes block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#routes ObservabilityPipeline#routes}
  */
  readonly routes?: ObservabilityPipelineConfigDestinationDatadogLogsRoutes[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogLogsToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    routes: cdktn.listMapper(observabilityPipelineConfigDestinationDatadogLogsRoutesToTerraform, true)(struct!.routes),
  }
}


export function observabilityPipelineConfigDestinationDatadogLogsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    routes: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationDatadogLogsRoutesToHclTerraform, true)(struct!.routes),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationDatadogLogsRoutesList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationDatadogLogsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationDatadogLogs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._routes?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.routes = this._routes?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationDatadogLogs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buffer.internalValue = undefined;
      this._routes.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buffer.internalValue = value.buffer;
      this._routes.internalValue = value.routes;
    }
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationDatadogLogsBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationDatadogLogsBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // routes - computed: false, optional: true, required: false
  private _routes = new ObservabilityPipelineConfigDestinationDatadogLogsRoutesList(this, "routes", false);
  public get routes() {
    return this._routes;
  }
  public putRoutes(value: ObservabilityPipelineConfigDestinationDatadogLogsRoutes[] | cdktn.IResolvable) {
    this._routes.internalValue = value;
  }
  public resetRoutes() {
    this._routes.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get routesInput() {
    return this._routes.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationDatadogLogsList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationDatadogLogs[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationDatadogLogsOutputReference {
    return new ObservabilityPipelineConfigDestinationDatadogLogsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationDatadogMetricsBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogMetricsBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogMetricsBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationDatadogMetricsBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogMetricsBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetricsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogMetrics {
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationDatadogMetricsBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogMetricsToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetrics | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationDatadogTracesToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogMetricsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogMetrics | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationDatadogTracesToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogTracesBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogTracesBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogTracesBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationDatadogTracesBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationDatadogTracesBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationDatadogTracesBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTracesBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationDatadogTraces {
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationDatadogTracesBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationDatadogTracesToTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTraces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
  }
}


export function observabilityPipelineConfigDestinationDatadogTracesToHclTerraform(struct?: ObservabilityPipelineConfigDestinationDatadogTraces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationDatadogTracesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationDatadogTraces | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationDatadogTraces | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._buffer.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._buffer.internalValue = value.buffer;
    }
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationDatadogTracesBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationDatadogTracesBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationDatadogTracesList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationDatadogTraces[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationDatadogTracesOutputReference {
    return new ObservabilityPipelineConfigDestinationDatadogTracesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationElasticsearchAuth {
  /**
  * Name of the environment variable or secret that holds the Elasticsearch password (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * The authentication strategy to use. Valid values are `basic`, `aws`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#strategy ObservabilityPipeline#strategy}
  */
  readonly strategy: string;
  /**
  * Name of the environment variable or secret that holds the Elasticsearch username (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
}

export function observabilityPipelineConfigDestinationElasticsearchAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseAuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearchBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationElasticsearchBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearchBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationElasticsearchBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearchBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationElasticsearchBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationElasticsearchBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationElasticsearchBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearchCompression {
  /**
  * The compression algorithm applied when sending data to Elasticsearch. Valid values are `none`, `gzip`, `zlib`, `zstd`, `snappy`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * The compression level. Only applicable for `gzip`, `zlib`, and `zstd` algorithms.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level?: number;
}

export function observabilityPipelineConfigDestinationElasticsearchCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearchDataStream {
  /**
  * When `true`, automatically routes events to the appropriate data stream based on the event content.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auto_routing ObservabilityPipeline#auto_routing}
  */
  readonly autoRouting?: boolean | cdktn.IResolvable;
  /**
  * The data stream dataset. This groups events by their source or application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dataset ObservabilityPipeline#dataset}
  */
  readonly dataset?: string;
  /**
  * The data stream type. This determines how events are categorized within the data stream.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dtype ObservabilityPipeline#dtype}
  */
  readonly dtype?: string;
  /**
  * The data stream namespace. This separates events into different environments or domains.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#namespace ObservabilityPipeline#namespace}
  */
  readonly namespace?: string;
  /**
  * When `true`, synchronizes data stream fields with the Elasticsearch index mapping.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#sync_fields ObservabilityPipeline#sync_fields}
  */
  readonly syncFields?: boolean | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationElasticsearchDataStreamToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchDataStream | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auto_routing: cdktn.booleanToTerraform(struct!.autoRouting),
    dataset: cdktn.stringToTerraform(struct!.dataset),
    dtype: cdktn.stringToTerraform(struct!.dtype),
    namespace: cdktn.stringToTerraform(struct!.namespace),
    sync_fields: cdktn.booleanToTerraform(struct!.syncFields),
  }
}


export function observabilityPipelineConfigDestinationElasticsearchDataStreamToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchDataStream | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auto_routing: {
      value: cdktn.booleanToHclTerraform(struct!.autoRouting),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    dataset: {
      value: cdktn.stringToHclTerraform(struct!.dataset),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dtype: {
      value: cdktn.stringToHclTerraform(struct!.dtype),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    namespace: {
      value: cdktn.stringToHclTerraform(struct!.namespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sync_fields: {
      value: cdktn.booleanToHclTerraform(struct!.syncFields),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationElasticsearchDataStreamOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationElasticsearchDataStream | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._autoRouting !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoRouting = this._autoRouting;
    }
    if (this._dataset !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataset = this._dataset;
    }
    if (this._dtype !== undefined) {
      hasAnyValues = true;
      internalValueResult.dtype = this._dtype;
    }
    if (this._namespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.namespace = this._namespace;
    }
    if (this._syncFields !== undefined) {
      hasAnyValues = true;
      internalValueResult.syncFields = this._syncFields;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationElasticsearchDataStream | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._autoRouting = undefined;
      this._dataset = undefined;
      this._dtype = undefined;
      this._namespace = undefined;
      this._syncFields = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._autoRouting = value.autoRouting;
      this._dataset = value.dataset;
      this._dtype = value.dtype;
      this._namespace = value.namespace;
      this._syncFields = value.syncFields;
    }
  }

  // auto_routing - computed: false, optional: true, required: false
  private _autoRouting?: boolean | cdktn.IResolvable; 
  public get autoRouting() {
    return this.getBooleanAttribute('auto_routing');
  }
  public set autoRouting(value: boolean | cdktn.IResolvable) {
    this._autoRouting = value;
  }
  public resetAutoRouting() {
    this._autoRouting = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoRoutingInput() {
    return this._autoRouting;
  }

  // dataset - computed: false, optional: true, required: false
  private _dataset?: string; 
  public get dataset() {
    return this.getStringAttribute('dataset');
  }
  public set dataset(value: string) {
    this._dataset = value;
  }
  public resetDataset() {
    this._dataset = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetInput() {
    return this._dataset;
  }

  // dtype - computed: false, optional: true, required: false
  private _dtype?: string; 
  public get dtype() {
    return this.getStringAttribute('dtype');
  }
  public set dtype(value: string) {
    this._dtype = value;
  }
  public resetDtype() {
    this._dtype = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dtypeInput() {
    return this._dtype;
  }

  // namespace - computed: false, optional: true, required: false
  private _namespace?: string; 
  public get namespace() {
    return this.getStringAttribute('namespace');
  }
  public set namespace(value: string) {
    this._namespace = value;
  }
  public resetNamespace() {
    this._namespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namespaceInput() {
    return this._namespace;
  }

  // sync_fields - computed: false, optional: true, required: false
  private _syncFields?: boolean | cdktn.IResolvable; 
  public get syncFields() {
    return this.getBooleanAttribute('sync_fields');
  }
  public set syncFields(value: boolean | cdktn.IResolvable) {
    this._syncFields = value;
  }
  public resetSyncFields() {
    this._syncFields = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get syncFieldsInput() {
    return this._syncFields;
  }
}

export class ObservabilityPipelineConfigDestinationElasticsearchDataStreamList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationElasticsearchDataStream[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationElasticsearchDataStreamOutputReference {
    return new ObservabilityPipelineConfigDestinationElasticsearchDataStreamOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationElasticsearchTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationElasticsearchTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationElasticsearchTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearchTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationElasticsearch {
  /**
  * The Elasticsearch API version to use. Set to `auto` to auto-detect. Valid values are `auto`, `v6`, `v7`, `v8`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#api_version ObservabilityPipeline#api_version}
  */
  readonly apiVersion?: string;
  /**
  * The name of the index to write events to in Elasticsearch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bulk_index ObservabilityPipeline#bulk_index}
  */
  readonly bulkIndex?: string;
  /**
  * Name of the environment variable or secret that holds the Elasticsearch endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * The name of the field used as the document ID in Elasticsearch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#id_key ObservabilityPipeline#id_key}
  */
  readonly idKey?: string;
  /**
  * The name of an Elasticsearch ingest pipeline to apply to events before indexing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#pipeline ObservabilityPipeline#pipeline}
  */
  readonly pipeline?: string;
  /**
  * When `true`, retries failed partial bulk requests when some events in a batch fail while others succeed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#request_retry_partial ObservabilityPipeline#request_retry_partial}
  */
  readonly requestRetryPartial?: boolean | cdktn.IResolvable;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationElasticsearchAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationElasticsearchBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationElasticsearchCompression[] | cdktn.IResolvable;
  /**
  * data_stream block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#data_stream ObservabilityPipeline#data_stream}
  */
  readonly dataStream?: ObservabilityPipelineConfigDestinationElasticsearchDataStream[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationElasticsearchTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationElasticsearchToTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_version: cdktn.stringToTerraform(struct!.apiVersion),
    bulk_index: cdktn.stringToTerraform(struct!.bulkIndex),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    id_key: cdktn.stringToTerraform(struct!.idKey),
    pipeline: cdktn.stringToTerraform(struct!.pipeline),
    request_retry_partial: cdktn.booleanToTerraform(struct!.requestRetryPartial),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseCompressionToTerraform, true)(struct!.compression),
    data_stream: cdktn.listMapper(observabilityPipelineConfigDestinationElasticsearchDataStreamToTerraform, true)(struct!.dataStream),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationElasticsearchToHclTerraform(struct?: ObservabilityPipelineConfigDestinationElasticsearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_version: {
      value: cdktn.stringToHclTerraform(struct!.apiVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bulk_index: {
      value: cdktn.stringToHclTerraform(struct!.bulkIndex),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    id_key: {
      value: cdktn.stringToHclTerraform(struct!.idKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    pipeline: {
      value: cdktn.stringToHclTerraform(struct!.pipeline),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    request_retry_partial: {
      value: cdktn.booleanToHclTerraform(struct!.requestRetryPartial),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseCompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseCompressionList",
    },
    data_stream: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationElasticsearchDataStreamToHclTerraform, true)(struct!.dataStream),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationElasticsearchDataStreamList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationElasticsearchOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationElasticsearch | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiVersion = this._apiVersion;
    }
    if (this._bulkIndex !== undefined) {
      hasAnyValues = true;
      internalValueResult.bulkIndex = this._bulkIndex;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._idKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.idKey = this._idKey;
    }
    if (this._pipeline !== undefined) {
      hasAnyValues = true;
      internalValueResult.pipeline = this._pipeline;
    }
    if (this._requestRetryPartial !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestRetryPartial = this._requestRetryPartial;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._dataStream?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataStream = this._dataStream?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationElasticsearch | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiVersion = undefined;
      this._bulkIndex = undefined;
      this._endpointUrlKey = undefined;
      this._idKey = undefined;
      this._pipeline = undefined;
      this._requestRetryPartial = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._dataStream.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiVersion = value.apiVersion;
      this._bulkIndex = value.bulkIndex;
      this._endpointUrlKey = value.endpointUrlKey;
      this._idKey = value.idKey;
      this._pipeline = value.pipeline;
      this._requestRetryPartial = value.requestRetryPartial;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._dataStream.internalValue = value.dataStream;
      this._tls.internalValue = value.tls;
    }
  }

  // api_version - computed: false, optional: true, required: false
  private _apiVersion?: string; 
  public get apiVersion() {
    return this.getStringAttribute('api_version');
  }
  public set apiVersion(value: string) {
    this._apiVersion = value;
  }
  public resetApiVersion() {
    this._apiVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiVersionInput() {
    return this._apiVersion;
  }

  // bulk_index - computed: false, optional: true, required: false
  private _bulkIndex?: string; 
  public get bulkIndex() {
    return this.getStringAttribute('bulk_index');
  }
  public set bulkIndex(value: string) {
    this._bulkIndex = value;
  }
  public resetBulkIndex() {
    this._bulkIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bulkIndexInput() {
    return this._bulkIndex;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // id_key - computed: false, optional: true, required: false
  private _idKey?: string; 
  public get idKey() {
    return this.getStringAttribute('id_key');
  }
  public set idKey(value: string) {
    this._idKey = value;
  }
  public resetIdKey() {
    this._idKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idKeyInput() {
    return this._idKey;
  }

  // pipeline - computed: false, optional: true, required: false
  private _pipeline?: string; 
  public get pipeline() {
    return this.getStringAttribute('pipeline');
  }
  public set pipeline(value: string) {
    this._pipeline = value;
  }
  public resetPipeline() {
    this._pipeline = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pipelineInput() {
    return this._pipeline;
  }

  // request_retry_partial - computed: false, optional: true, required: false
  private _requestRetryPartial?: boolean | cdktn.IResolvable; 
  public get requestRetryPartial() {
    return this.getBooleanAttribute('request_retry_partial');
  }
  public set requestRetryPartial(value: boolean | cdktn.IResolvable) {
    this._requestRetryPartial = value;
  }
  public resetRequestRetryPartial() {
    this._requestRetryPartial = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestRetryPartialInput() {
    return this._requestRetryPartial;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationClickhouseAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationElasticsearchAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationElasticsearchAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationElasticsearchBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationElasticsearchBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationClickhouseCompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationElasticsearchCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationElasticsearchCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }

  // data_stream - computed: false, optional: true, required: false
  private _dataStream = new ObservabilityPipelineConfigDestinationElasticsearchDataStreamList(this, "data_stream", false);
  public get dataStream() {
    return this._dataStream;
  }
  public putDataStream(value: ObservabilityPipelineConfigDestinationElasticsearchDataStream[] | cdktn.IResolvable) {
    this._dataStream.internalValue = value;
  }
  public resetDataStream() {
    this._dataStream.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataStreamInput() {
    return this._dataStream.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationElasticsearchTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationElasticsearchTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationElasticsearchList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationElasticsearch[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationElasticsearchOutputReference {
    return new ObservabilityPipelineConfigDestinationElasticsearchOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth {
  /**
  * Path to the Google Cloud service account key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#credentials_file ObservabilityPipeline#credentials_file}
  */
  readonly credentialsFile: string;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression {
  /**
  * Compression algorithm. One of `gzip` or `zstd`. Valid values are `gzip`, `zstd`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
  /**
  * Compression level. Applies to `gzip` (1-9) and `zstd` (1-21).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#level ObservabilityPipeline#level}
  */
  readonly level: number;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata {
  /**
  * The metadata key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#name ObservabilityPipeline#name}
  */
  readonly name: string;
  /**
  * The metadata value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#value ObservabilityPipeline#value}
  */
  readonly value: string;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageMetadataToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageMetadataToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleCloudStorage {
  /**
  * Access control list setting for objects written to the bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#acl ObservabilityPipeline#acl}
  */
  readonly acl?: string;
  /**
  * Name of the GCS bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bucket ObservabilityPipeline#bucket}
  */
  readonly bucket: string;
  /**
  * Optional prefix for object keys within the GCS bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_prefix ObservabilityPipeline#key_prefix}
  */
  readonly keyPrefix?: string;
  /**
  * Storage class used for objects stored in GCS.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#storage_class ObservabilityPipeline#storage_class}
  */
  readonly storageClass: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression[] | cdktn.IResolvable;
  /**
  * metadata block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#metadata ObservabilityPipeline#metadata}
  */
  readonly metadata?: ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGoogleCloudStorageToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    acl: cdktn.stringToTerraform(struct!.acl),
    bucket: cdktn.stringToTerraform(struct!.bucket),
    key_prefix: cdktn.stringToTerraform(struct!.keyPrefix),
    storage_class: cdktn.stringToTerraform(struct!.storageClass),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceGooglePubsubAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationAmazonS3CompressionToTerraform, true)(struct!.compression),
    metadata: cdktn.listMapper(observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToTerraform, true)(struct!.metadata),
  }
}


export function observabilityPipelineConfigDestinationGoogleCloudStorageToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleCloudStorage | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    acl: {
      value: cdktn.stringToHclTerraform(struct!.acl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bucket: {
      value: cdktn.stringToHclTerraform(struct!.bucket),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_prefix: {
      value: cdktn.stringToHclTerraform(struct!.keyPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    storage_class: {
      value: cdktn.stringToHclTerraform(struct!.storageClass),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceGooglePubsubAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationAmazonS3CompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationAmazonS3CompressionList",
    },
    metadata: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToHclTerraform, true)(struct!.metadata),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaLibrdkafkaOptionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationGoogleCloudStorageOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationGoogleCloudStorage | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._acl !== undefined) {
      hasAnyValues = true;
      internalValueResult.acl = this._acl;
    }
    if (this._bucket !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucket = this._bucket;
    }
    if (this._keyPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyPrefix = this._keyPrefix;
    }
    if (this._storageClass !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageClass = this._storageClass;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._metadata?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.metadata = this._metadata?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationGoogleCloudStorage | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._acl = undefined;
      this._bucket = undefined;
      this._keyPrefix = undefined;
      this._storageClass = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._metadata.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._acl = value.acl;
      this._bucket = value.bucket;
      this._keyPrefix = value.keyPrefix;
      this._storageClass = value.storageClass;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._metadata.internalValue = value.metadata;
    }
  }

  // acl - computed: false, optional: true, required: false
  private _acl?: string; 
  public get acl() {
    return this.getStringAttribute('acl');
  }
  public set acl(value: string) {
    this._acl = value;
  }
  public resetAcl() {
    this._acl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aclInput() {
    return this._acl;
  }

  // bucket - computed: false, optional: false, required: true
  private _bucket?: string; 
  public get bucket() {
    return this.getStringAttribute('bucket');
  }
  public set bucket(value: string) {
    this._bucket = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketInput() {
    return this._bucket;
  }

  // key_prefix - computed: false, optional: true, required: false
  private _keyPrefix?: string; 
  public get keyPrefix() {
    return this.getStringAttribute('key_prefix');
  }
  public set keyPrefix(value: string) {
    this._keyPrefix = value;
  }
  public resetKeyPrefix() {
    this._keyPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyPrefixInput() {
    return this._keyPrefix;
  }

  // storage_class - computed: false, optional: false, required: true
  private _storageClass?: string; 
  public get storageClass() {
    return this.getStringAttribute('storage_class');
  }
  public set storageClass(value: string) {
    this._storageClass = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageClassInput() {
    return this._storageClass;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceGooglePubsubAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationGoogleCloudStorageAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationGoogleCloudStorageBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationAmazonS3CompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput(): ObservabilityPipelineConfigDestinationGoogleCloudStorageCompression[] | cdktn.IResolvable | undefined {
    return this._compression.internalValue;
  }

  // metadata - computed: false, optional: true, required: false
  private _metadata = new ObservabilityPipelineConfigSourceKafkaLibrdkafkaOptionList(this, "metadata", false);
  public get metadata() {
    return this._metadata;
  }
  public putMetadata(value: ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata[] | cdktn.IResolvable) {
    this._metadata.internalValue = value;
  }
  public resetMetadata() {
    this._metadata.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metadataInput(): ObservabilityPipelineConfigDestinationGoogleCloudStorageMetadata[] | cdktn.IResolvable | undefined {
    return this._metadata.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationGoogleCloudStorageList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationGoogleCloudStorage[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationGoogleCloudStorageOutputReference {
    return new ObservabilityPipelineConfigDestinationGoogleCloudStorageOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationGooglePubsubAuth {
  /**
  * Path to the Google Cloud service account key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#credentials_file ObservabilityPipeline#credentials_file}
  */
  readonly credentialsFile: string;
}

export function observabilityPipelineConfigDestinationGooglePubsubAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGooglePubsubAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGooglePubsubBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGooglePubsubBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGooglePubsubBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationGooglePubsubBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationGooglePubsubBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGooglePubsubBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGooglePubsubTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationGooglePubsubTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGooglePubsubTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsubTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGooglePubsub {
  /**
  * Encoding format for log events. Valid values: `json`, `raw_message`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding: string;
  /**
  * Name of the environment variable or secret that holds the Google Cloud Pub/Sub endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * The Google Cloud project ID that owns the Pub/Sub topic.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#project ObservabilityPipeline#project}
  */
  readonly project: string;
  /**
  * The Pub/Sub topic name to publish logs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#topic ObservabilityPipeline#topic}
  */
  readonly topic: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationGooglePubsubAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationGooglePubsubBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationGooglePubsubTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGooglePubsubToTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsub | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    encoding: cdktn.stringToTerraform(struct!.encoding),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    project: cdktn.stringToTerraform(struct!.project),
    topic: cdktn.stringToTerraform(struct!.topic),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceGooglePubsubAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationGooglePubsubToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGooglePubsub | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    encoding: {
      value: cdktn.stringToHclTerraform(struct!.encoding),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    project: {
      value: cdktn.stringToHclTerraform(struct!.project),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    topic: {
      value: cdktn.stringToHclTerraform(struct!.topic),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceGooglePubsubAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationGooglePubsubOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationGooglePubsub | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._encoding !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._project !== undefined) {
      hasAnyValues = true;
      internalValueResult.project = this._project;
    }
    if (this._topic !== undefined) {
      hasAnyValues = true;
      internalValueResult.topic = this._topic;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationGooglePubsub | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._encoding = undefined;
      this._endpointUrlKey = undefined;
      this._project = undefined;
      this._topic = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._encoding = value.encoding;
      this._endpointUrlKey = value.endpointUrlKey;
      this._project = value.project;
      this._topic = value.topic;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // encoding - computed: false, optional: false, required: true
  private _encoding?: string; 
  public get encoding() {
    return this.getStringAttribute('encoding');
  }
  public set encoding(value: string) {
    this._encoding = value;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // project - computed: false, optional: false, required: true
  private _project?: string; 
  public get project() {
    return this.getStringAttribute('project');
  }
  public set project(value: string) {
    this._project = value;
  }
  // Temporarily expose input value. Use with caution.
  public get projectInput() {
    return this._project;
  }

  // topic - computed: false, optional: false, required: true
  private _topic?: string; 
  public get topic() {
    return this.getStringAttribute('topic');
  }
  public set topic(value: string) {
    this._topic = value;
  }
  // Temporarily expose input value. Use with caution.
  public get topicInput() {
    return this._topic;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceGooglePubsubAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationGooglePubsubAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationGooglePubsubAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationGooglePubsubBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationGooglePubsubBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationGooglePubsubTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationGooglePubsubTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationGooglePubsubList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationGooglePubsub[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationGooglePubsubOutputReference {
    return new ObservabilityPipelineConfigDestinationGooglePubsubOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationGoogleSecopsAuth {
  /**
  * Path to the Google Cloud service account key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#credentials_file ObservabilityPipeline#credentials_file}
  */
  readonly credentialsFile: string;
}

export function observabilityPipelineConfigDestinationGoogleSecopsAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleSecopsAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleSecopsBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleSecopsBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleSecopsBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationGoogleSecopsBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationGoogleSecopsBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecopsBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationGoogleSecops {
  /**
  * The Google SecOps customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#customer_id ObservabilityPipeline#customer_id}
  */
  readonly customerId: string;
  /**
  * The encoding format for the logs sent to Google SecOps. Valid values are `json`, `raw_message`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding: string;
  /**
  * Name of the environment variable or secret that holds the Google Chronicle endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * The log type metadata associated with the Google SecOps destination.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#log_type ObservabilityPipeline#log_type}
  */
  readonly logType: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationGoogleSecopsAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationGoogleSecopsBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationGoogleSecopsToTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecops | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    customer_id: cdktn.stringToTerraform(struct!.customerId),
    encoding: cdktn.stringToTerraform(struct!.encoding),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    log_type: cdktn.stringToTerraform(struct!.logType),
    auth: cdktn.listMapper(observabilityPipelineConfigSourceGooglePubsubAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
  }
}


export function observabilityPipelineConfigDestinationGoogleSecopsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationGoogleSecops | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    customer_id: {
      value: cdktn.stringToHclTerraform(struct!.customerId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    encoding: {
      value: cdktn.stringToHclTerraform(struct!.encoding),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    log_type: {
      value: cdktn.stringToHclTerraform(struct!.logType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceGooglePubsubAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceGooglePubsubAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationGoogleSecopsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationGoogleSecops | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customerId !== undefined) {
      hasAnyValues = true;
      internalValueResult.customerId = this._customerId;
    }
    if (this._encoding !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._logType !== undefined) {
      hasAnyValues = true;
      internalValueResult.logType = this._logType;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationGoogleSecops | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customerId = undefined;
      this._encoding = undefined;
      this._endpointUrlKey = undefined;
      this._logType = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customerId = value.customerId;
      this._encoding = value.encoding;
      this._endpointUrlKey = value.endpointUrlKey;
      this._logType = value.logType;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
    }
  }

  // customer_id - computed: false, optional: false, required: true
  private _customerId?: string; 
  public get customerId() {
    return this.getStringAttribute('customer_id');
  }
  public set customerId(value: string) {
    this._customerId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get customerIdInput() {
    return this._customerId;
  }

  // encoding - computed: false, optional: false, required: true
  private _encoding?: string; 
  public get encoding() {
    return this.getStringAttribute('encoding');
  }
  public set encoding(value: string) {
    this._encoding = value;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // log_type - computed: false, optional: false, required: true
  private _logType?: string; 
  public get logType() {
    return this.getStringAttribute('log_type');
  }
  public set logType(value: string) {
    this._logType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get logTypeInput() {
    return this._logType;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigSourceGooglePubsubAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationGoogleSecopsAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationGoogleSecopsAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationGoogleSecopsBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationGoogleSecopsBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationGoogleSecopsList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationGoogleSecops[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationGoogleSecopsOutputReference {
    return new ObservabilityPipelineConfigDestinationGoogleSecopsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationHttpClientBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationHttpClientBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationHttpClientBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationHttpClientBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationHttpClientBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationHttpClientBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationHttpClientBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationHttpClientBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationHttpClientBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationHttpClientBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationHttpClientBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationHttpClientCompression {
  /**
  * Compression algorithm. Valid values are `gzip`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#algorithm ObservabilityPipeline#algorithm}
  */
  readonly algorithm: string;
}

export function observabilityPipelineConfigDestinationHttpClientCompressionToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientCompression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    algorithm: cdktn.stringToTerraform(struct!.algorithm),
  }
}


export function observabilityPipelineConfigDestinationHttpClientCompressionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientCompression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    algorithm: {
      value: cdktn.stringToHclTerraform(struct!.algorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationHttpClientCompressionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationHttpClientCompression | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._algorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.algorithm = this._algorithm;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationHttpClientCompression | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._algorithm = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._algorithm = value.algorithm;
    }
  }

  // algorithm - computed: false, optional: false, required: true
  private _algorithm?: string; 
  public get algorithm() {
    return this.getStringAttribute('algorithm');
  }
  public set algorithm(value: string) {
    this._algorithm = value;
  }
  // Temporarily expose input value. Use with caution.
  public get algorithmInput() {
    return this._algorithm;
  }
}

export class ObservabilityPipelineConfigDestinationHttpClientCompressionList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationHttpClientCompression[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationHttpClientCompressionOutputReference {
    return new ObservabilityPipelineConfigDestinationHttpClientCompressionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationHttpClientTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
  /**
  * Server name to use for Server Name Indication (SNI) and to verify against the certificate presented by the remote host. Use this when the address you connect to doesn't match the certificate's Common Name or Subject Alternative Name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#server_name ObservabilityPipeline#server_name}
  */
  readonly serverName?: string;
}

export function observabilityPipelineConfigDestinationHttpClientTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationHttpClientTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClientTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationHttpClient {
  /**
  * HTTP authentication strategy. Valid values are `none`, `basic`, `bearer`, `custom`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth_strategy ObservabilityPipeline#auth_strategy}
  */
  readonly authStrategy?: string;
  /**
  * Name of the environment variable or secret that holds the custom authentication header value. Used with the `custom` auth strategy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#custom_key ObservabilityPipeline#custom_key}
  */
  readonly customKey?: string;
  /**
  * Encoding format for events. Valid values are `json`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding: string;
  /**
  * Name of the environment variable or secret that holds the password.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * Name of the environment variable or secret that holds the authentication token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#token_key ObservabilityPipeline#token_key}
  */
  readonly tokenKey?: string;
  /**
  * Name of the environment variable or secret that holds the request URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#uri_key ObservabilityPipeline#uri_key}
  */
  readonly uriKey?: string;
  /**
  * Name of the environment variable or secret that holds the username.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationHttpClientBuffer[] | cdktn.IResolvable;
  /**
  * compression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: ObservabilityPipelineConfigDestinationHttpClientCompression[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationHttpClientTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationHttpClientToTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClient | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_strategy: cdktn.stringToTerraform(struct!.authStrategy),
    custom_key: cdktn.stringToTerraform(struct!.customKey),
    encoding: cdktn.stringToTerraform(struct!.encoding),
    password_key: cdktn.stringToTerraform(struct!.passwordKey),
    token_key: cdktn.stringToTerraform(struct!.tokenKey),
    uri_key: cdktn.stringToTerraform(struct!.uriKey),
    username_key: cdktn.stringToTerraform(struct!.usernameKey),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    compression: cdktn.listMapper(observabilityPipelineConfigDestinationHttpClientCompressionToTerraform, true)(struct!.compression),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceHttpClientTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationHttpClientToHclTerraform(struct?: ObservabilityPipelineConfigDestinationHttpClient | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_strategy: {
      value: cdktn.stringToHclTerraform(struct!.authStrategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_key: {
      value: cdktn.stringToHclTerraform(struct!.customKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    encoding: {
      value: cdktn.stringToHclTerraform(struct!.encoding),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password_key: {
      value: cdktn.stringToHclTerraform(struct!.passwordKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_key: {
      value: cdktn.stringToHclTerraform(struct!.tokenKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    uri_key: {
      value: cdktn.stringToHclTerraform(struct!.uriKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username_key: {
      value: cdktn.stringToHclTerraform(struct!.usernameKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    compression: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationHttpClientCompressionToHclTerraform, true)(struct!.compression),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationHttpClientCompressionList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceHttpClientTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceHttpClientTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationHttpClientOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationHttpClient | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authStrategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.authStrategy = this._authStrategy;
    }
    if (this._customKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.customKey = this._customKey;
    }
    if (this._encoding !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding;
    }
    if (this._passwordKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordKey = this._passwordKey;
    }
    if (this._tokenKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenKey = this._tokenKey;
    }
    if (this._uriKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.uriKey = this._uriKey;
    }
    if (this._usernameKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameKey = this._usernameKey;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._compression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationHttpClient | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authStrategy = undefined;
      this._customKey = undefined;
      this._encoding = undefined;
      this._passwordKey = undefined;
      this._tokenKey = undefined;
      this._uriKey = undefined;
      this._usernameKey = undefined;
      this._buffer.internalValue = undefined;
      this._compression.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authStrategy = value.authStrategy;
      this._customKey = value.customKey;
      this._encoding = value.encoding;
      this._passwordKey = value.passwordKey;
      this._tokenKey = value.tokenKey;
      this._uriKey = value.uriKey;
      this._usernameKey = value.usernameKey;
      this._buffer.internalValue = value.buffer;
      this._compression.internalValue = value.compression;
      this._tls.internalValue = value.tls;
    }
  }

  // auth_strategy - computed: false, optional: true, required: false
  private _authStrategy?: string; 
  public get authStrategy() {
    return this.getStringAttribute('auth_strategy');
  }
  public set authStrategy(value: string) {
    this._authStrategy = value;
  }
  public resetAuthStrategy() {
    this._authStrategy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authStrategyInput() {
    return this._authStrategy;
  }

  // custom_key - computed: false, optional: true, required: false
  private _customKey?: string; 
  public get customKey() {
    return this.getStringAttribute('custom_key');
  }
  public set customKey(value: string) {
    this._customKey = value;
  }
  public resetCustomKey() {
    this._customKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customKeyInput() {
    return this._customKey;
  }

  // encoding - computed: false, optional: false, required: true
  private _encoding?: string; 
  public get encoding() {
    return this.getStringAttribute('encoding');
  }
  public set encoding(value: string) {
    this._encoding = value;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding;
  }

  // password_key - computed: false, optional: true, required: false
  private _passwordKey?: string; 
  public get passwordKey() {
    return this.getStringAttribute('password_key');
  }
  public set passwordKey(value: string) {
    this._passwordKey = value;
  }
  public resetPasswordKey() {
    this._passwordKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordKeyInput() {
    return this._passwordKey;
  }

  // token_key - computed: false, optional: true, required: false
  private _tokenKey?: string; 
  public get tokenKey() {
    return this.getStringAttribute('token_key');
  }
  public set tokenKey(value: string) {
    this._tokenKey = value;
  }
  public resetTokenKey() {
    this._tokenKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenKeyInput() {
    return this._tokenKey;
  }

  // uri_key - computed: false, optional: true, required: false
  private _uriKey?: string; 
  public get uriKey() {
    return this.getStringAttribute('uri_key');
  }
  public set uriKey(value: string) {
    this._uriKey = value;
  }
  public resetUriKey() {
    this._uriKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get uriKeyInput() {
    return this._uriKey;
  }

  // username_key - computed: false, optional: true, required: false
  private _usernameKey?: string; 
  public get usernameKey() {
    return this.getStringAttribute('username_key');
  }
  public set usernameKey(value: string) {
    this._usernameKey = value;
  }
  public resetUsernameKey() {
    this._usernameKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameKeyInput() {
    return this._usernameKey;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationHttpClientBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationHttpClientBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // compression - computed: false, optional: true, required: false
  private _compression = new ObservabilityPipelineConfigDestinationHttpClientCompressionList(this, "compression", false);
  public get compression() {
    return this._compression;
  }
  public putCompression(value: ObservabilityPipelineConfigDestinationHttpClientCompression[] | cdktn.IResolvable) {
    this._compression.internalValue = value;
  }
  public resetCompression() {
    this._compression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput() {
    return this._compression.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceHttpClientTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationHttpClientTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationHttpClientTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationHttpClientList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationHttpClient[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationHttpClientOutputReference {
    return new ObservabilityPipelineConfigDestinationHttpClientOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationKafkaBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBufferDisk | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_size: cdktn.numberToTerraform(struct!.maxSize),
    when_full: cdktn.stringToTerraform(struct!.whenFull),
  }
}


export function observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBufferDisk | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_size: {
      value: cdktn.numberToHclTerraform(struct!.maxSize),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    when_full: {
      value: cdktn.stringToHclTerraform(struct!.whenFull),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationKafkaBufferDiskOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationKafkaBufferDisk | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxSize = this._maxSize;
    }
    if (this._whenFull !== undefined) {
      hasAnyValues = true;
      internalValueResult.whenFull = this._whenFull;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationKafkaBufferDisk | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxSize = undefined;
      this._whenFull = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxSize = value.maxSize;
      this._whenFull = value.whenFull;
    }
  }

  // max_size - computed: false, optional: true, required: false
  private _maxSize?: number; 
  public get maxSize() {
    return this.getNumberAttribute('max_size');
  }
  public set maxSize(value: number) {
    this._maxSize = value;
  }
  public resetMaxSize() {
    this._maxSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxSizeInput() {
    return this._maxSize;
  }

  // when_full - computed: true, optional: true, required: false
  private _whenFull?: string; 
  public get whenFull() {
    return this.getStringAttribute('when_full');
  }
  public set whenFull(value: string) {
    this._whenFull = value;
  }
  public resetWhenFull() {
    this._whenFull = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get whenFullInput() {
    return this._whenFull;
  }
}

export class ObservabilityPipelineConfigDestinationKafkaBufferDiskList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationKafkaBufferDisk[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationKafkaBufferDiskOutputReference {
    return new ObservabilityPipelineConfigDestinationKafkaBufferDiskOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationKafkaBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBufferMemory | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_events: cdktn.numberToTerraform(struct!.maxEvents),
    max_size: cdktn.numberToTerraform(struct!.maxSize),
    when_full: cdktn.stringToTerraform(struct!.whenFull),
  }
}


export function observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBufferMemory | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_events: {
      value: cdktn.numberToHclTerraform(struct!.maxEvents),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_size: {
      value: cdktn.numberToHclTerraform(struct!.maxSize),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    when_full: {
      value: cdktn.stringToHclTerraform(struct!.whenFull),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationKafkaBufferMemoryOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationKafkaBufferMemory | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxEvents !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxEvents = this._maxEvents;
    }
    if (this._maxSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxSize = this._maxSize;
    }
    if (this._whenFull !== undefined) {
      hasAnyValues = true;
      internalValueResult.whenFull = this._whenFull;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationKafkaBufferMemory | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxEvents = undefined;
      this._maxSize = undefined;
      this._whenFull = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxEvents = value.maxEvents;
      this._maxSize = value.maxSize;
      this._whenFull = value.whenFull;
    }
  }

  // max_events - computed: false, optional: true, required: false
  private _maxEvents?: number; 
  public get maxEvents() {
    return this.getNumberAttribute('max_events');
  }
  public set maxEvents(value: number) {
    this._maxEvents = value;
  }
  public resetMaxEvents() {
    this._maxEvents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxEventsInput() {
    return this._maxEvents;
  }

  // max_size - computed: false, optional: true, required: false
  private _maxSize?: number; 
  public get maxSize() {
    return this.getNumberAttribute('max_size');
  }
  public set maxSize(value: number) {
    this._maxSize = value;
  }
  public resetMaxSize() {
    this._maxSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxSizeInput() {
    return this._maxSize;
  }

  // when_full - computed: true, optional: true, required: false
  private _whenFull?: string; 
  public get whenFull() {
    return this.getStringAttribute('when_full');
  }
  public set whenFull(value: string) {
    this._whenFull = value;
  }
  public resetWhenFull() {
    this._whenFull = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get whenFullInput() {
    return this._whenFull;
  }
}

export class ObservabilityPipelineConfigDestinationKafkaBufferMemoryList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationKafkaBufferMemory[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationKafkaBufferMemoryOutputReference {
    return new ObservabilityPipelineConfigDestinationKafkaBufferMemoryOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationKafkaBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationKafkaBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationKafkaBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBuffer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    disk: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform, true)(struct!.disk),
    memory: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform, true)(struct!.memory),
  }
}


export function observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaBuffer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    disk: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform, true)(struct!.disk),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferDiskList",
    },
    memory: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform, true)(struct!.memory),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferMemoryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationKafkaBufferOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationKafkaBuffer | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._disk?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.disk = this._disk?.internalValue;
    }
    if (this._memory?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.memory = this._memory?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationKafkaBuffer | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._disk.internalValue = undefined;
      this._memory.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._disk.internalValue = value.disk;
      this._memory.internalValue = value.memory;
    }
  }

  // disk - computed: false, optional: true, required: false
  private _disk = new ObservabilityPipelineConfigDestinationKafkaBufferDiskList(this, "disk", false);
  public get disk() {
    return this._disk;
  }
  public putDisk(value: ObservabilityPipelineConfigDestinationKafkaBufferDisk[] | cdktn.IResolvable) {
    this._disk.internalValue = value;
  }
  public resetDisk() {
    this._disk.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get diskInput() {
    return this._disk.internalValue;
  }

  // memory - computed: false, optional: true, required: false
  private _memory = new ObservabilityPipelineConfigDestinationKafkaBufferMemoryList(this, "memory", false);
  public get memory() {
    return this._memory;
  }
  public putMemory(value: ObservabilityPipelineConfigDestinationKafkaBufferMemory[] | cdktn.IResolvable) {
    this._memory.internalValue = value;
  }
  public resetMemory() {
    this._memory.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get memoryInput() {
    return this._memory.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationKafkaBufferList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationKafkaBuffer[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationKafkaBufferOutputReference {
    return new ObservabilityPipelineConfigDestinationKafkaBufferOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption {
  /**
  * The name of the librdkafka configuration option.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#name ObservabilityPipeline#name}
  */
  readonly name: string;
  /**
  * The value of the librdkafka configuration option.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#value ObservabilityPipeline#value}
  */
  readonly value: string;
}

export function observabilityPipelineConfigDestinationKafkaLibrdkafkaOptionToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToTerraform(struct);
}

export function observabilityPipelineConfigDestinationKafkaLibrdkafkaOptionToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationKafkaSasl {
  /**
  * SASL authentication mechanism. Valid values are `PLAIN`, `SCRAM-SHA-256`, `SCRAM-SHA-512`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#mechanism ObservabilityPipeline#mechanism}
  */
  readonly mechanism: string;
  /**
  * Name of the environment variable or secret that holds the SASL password.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * Name of the environment variable or secret that holds the SASL username.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
}

export function observabilityPipelineConfigDestinationKafkaSaslToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaSasl | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaSaslToTerraform(struct);
}

export function observabilityPipelineConfigDestinationKafkaSaslToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaSasl | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaSaslToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationKafkaTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationKafkaTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationKafkaTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafkaTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationKafka {
  /**
  * Name of the environment variable or secret that holds the Kafka bootstrap servers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bootstrap_servers_key ObservabilityPipeline#bootstrap_servers_key}
  */
  readonly bootstrapServersKey?: string;
  /**
  * Compression codec for Kafka messages. Valid values are `none`, `gzip`, `snappy`, `lz4`, `zstd`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#compression ObservabilityPipeline#compression}
  */
  readonly compression?: string;
  /**
  * Encoding format for log events. Valid values are `json`, `raw_message`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#encoding ObservabilityPipeline#encoding}
  */
  readonly encoding: string;
  /**
  * The field name to use for Kafka message headers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#headers_key ObservabilityPipeline#headers_key}
  */
  readonly headersKey?: string;
  /**
  * The field name to use as the Kafka message key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_field ObservabilityPipeline#key_field}
  */
  readonly keyField?: string;
  /**
  * Maximum time in milliseconds to wait for message delivery confirmation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#message_timeout_ms ObservabilityPipeline#message_timeout_ms}
  */
  readonly messageTimeoutMs?: number;
  /**
  * Duration in seconds for the rate limit window.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#rate_limit_duration_secs ObservabilityPipeline#rate_limit_duration_secs}
  */
  readonly rateLimitDurationSecs?: number;
  /**
  * Maximum number of messages allowed per rate limit duration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#rate_limit_num ObservabilityPipeline#rate_limit_num}
  */
  readonly rateLimitNum?: number;
  /**
  * Socket timeout in milliseconds for network requests.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#socket_timeout_ms ObservabilityPipeline#socket_timeout_ms}
  */
  readonly socketTimeoutMs?: number;
  /**
  * The Kafka topic name to publish logs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#topic ObservabilityPipeline#topic}
  */
  readonly topic: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationKafkaBuffer[] | cdktn.IResolvable;
  /**
  * librdkafka_option block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#librdkafka_option ObservabilityPipeline#librdkafka_option}
  */
  readonly librdkafkaOption?: ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption[] | cdktn.IResolvable;
  /**
  * sasl block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#sasl ObservabilityPipeline#sasl}
  */
  readonly sasl?: ObservabilityPipelineConfigDestinationKafkaSasl[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationKafkaTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationKafkaToTerraform(struct?: ObservabilityPipelineConfigDestinationKafka | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bootstrap_servers_key: cdktn.stringToTerraform(struct!.bootstrapServersKey),
    compression: cdktn.stringToTerraform(struct!.compression),
    encoding: cdktn.stringToTerraform(struct!.encoding),
    headers_key: cdktn.stringToTerraform(struct!.headersKey),
    key_field: cdktn.stringToTerraform(struct!.keyField),
    message_timeout_ms: cdktn.numberToTerraform(struct!.messageTimeoutMs),
    rate_limit_duration_secs: cdktn.numberToTerraform(struct!.rateLimitDurationSecs),
    rate_limit_num: cdktn.numberToTerraform(struct!.rateLimitNum),
    socket_timeout_ms: cdktn.numberToTerraform(struct!.socketTimeoutMs),
    topic: cdktn.stringToTerraform(struct!.topic),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    librdkafka_option: cdktn.listMapper(observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToTerraform, true)(struct!.librdkafkaOption),
    sasl: cdktn.listMapper(observabilityPipelineConfigSourceKafkaSaslToTerraform, true)(struct!.sasl),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationKafkaToHclTerraform(struct?: ObservabilityPipelineConfigDestinationKafka | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bootstrap_servers_key: {
      value: cdktn.stringToHclTerraform(struct!.bootstrapServersKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compression: {
      value: cdktn.stringToHclTerraform(struct!.compression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    encoding: {
      value: cdktn.stringToHclTerraform(struct!.encoding),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    headers_key: {
      value: cdktn.stringToHclTerraform(struct!.headersKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_field: {
      value: cdktn.stringToHclTerraform(struct!.keyField),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    message_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.messageTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    rate_limit_duration_secs: {
      value: cdktn.numberToHclTerraform(struct!.rateLimitDurationSecs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    rate_limit_num: {
      value: cdktn.numberToHclTerraform(struct!.rateLimitNum),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    socket_timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.socketTimeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    topic: {
      value: cdktn.stringToHclTerraform(struct!.topic),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    librdkafka_option: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaLibrdkafkaOptionToHclTerraform, true)(struct!.librdkafkaOption),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaLibrdkafkaOptionList",
    },
    sasl: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaSaslToHclTerraform, true)(struct!.sasl),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaSaslList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationKafkaOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationKafka | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bootstrapServersKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.bootstrapServersKey = this._bootstrapServersKey;
    }
    if (this._compression !== undefined) {
      hasAnyValues = true;
      internalValueResult.compression = this._compression;
    }
    if (this._encoding !== undefined) {
      hasAnyValues = true;
      internalValueResult.encoding = this._encoding;
    }
    if (this._headersKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.headersKey = this._headersKey;
    }
    if (this._keyField !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyField = this._keyField;
    }
    if (this._messageTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.messageTimeoutMs = this._messageTimeoutMs;
    }
    if (this._rateLimitDurationSecs !== undefined) {
      hasAnyValues = true;
      internalValueResult.rateLimitDurationSecs = this._rateLimitDurationSecs;
    }
    if (this._rateLimitNum !== undefined) {
      hasAnyValues = true;
      internalValueResult.rateLimitNum = this._rateLimitNum;
    }
    if (this._socketTimeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.socketTimeoutMs = this._socketTimeoutMs;
    }
    if (this._topic !== undefined) {
      hasAnyValues = true;
      internalValueResult.topic = this._topic;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._librdkafkaOption?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.librdkafkaOption = this._librdkafkaOption?.internalValue;
    }
    if (this._sasl?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sasl = this._sasl?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationKafka | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bootstrapServersKey = undefined;
      this._compression = undefined;
      this._encoding = undefined;
      this._headersKey = undefined;
      this._keyField = undefined;
      this._messageTimeoutMs = undefined;
      this._rateLimitDurationSecs = undefined;
      this._rateLimitNum = undefined;
      this._socketTimeoutMs = undefined;
      this._topic = undefined;
      this._buffer.internalValue = undefined;
      this._librdkafkaOption.internalValue = undefined;
      this._sasl.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bootstrapServersKey = value.bootstrapServersKey;
      this._compression = value.compression;
      this._encoding = value.encoding;
      this._headersKey = value.headersKey;
      this._keyField = value.keyField;
      this._messageTimeoutMs = value.messageTimeoutMs;
      this._rateLimitDurationSecs = value.rateLimitDurationSecs;
      this._rateLimitNum = value.rateLimitNum;
      this._socketTimeoutMs = value.socketTimeoutMs;
      this._topic = value.topic;
      this._buffer.internalValue = value.buffer;
      this._librdkafkaOption.internalValue = value.librdkafkaOption;
      this._sasl.internalValue = value.sasl;
      this._tls.internalValue = value.tls;
    }
  }

  // bootstrap_servers_key - computed: false, optional: true, required: false
  private _bootstrapServersKey?: string; 
  public get bootstrapServersKey() {
    return this.getStringAttribute('bootstrap_servers_key');
  }
  public set bootstrapServersKey(value: string) {
    this._bootstrapServersKey = value;
  }
  public resetBootstrapServersKey() {
    this._bootstrapServersKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bootstrapServersKeyInput() {
    return this._bootstrapServersKey;
  }

  // compression - computed: false, optional: true, required: false
  private _compression?: string; 
  public get compression() {
    return this.getStringAttribute('compression');
  }
  public set compression(value: string) {
    this._compression = value;
  }
  public resetCompression() {
    this._compression = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compressionInput() {
    return this._compression;
  }

  // encoding - computed: false, optional: false, required: true
  private _encoding?: string; 
  public get encoding() {
    return this.getStringAttribute('encoding');
  }
  public set encoding(value: string) {
    this._encoding = value;
  }
  // Temporarily expose input value. Use with caution.
  public get encodingInput() {
    return this._encoding;
  }

  // headers_key - computed: false, optional: true, required: false
  private _headersKey?: string; 
  public get headersKey() {
    return this.getStringAttribute('headers_key');
  }
  public set headersKey(value: string) {
    this._headersKey = value;
  }
  public resetHeadersKey() {
    this._headersKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headersKeyInput() {
    return this._headersKey;
  }

  // key_field - computed: false, optional: true, required: false
  private _keyField?: string; 
  public get keyField() {
    return this.getStringAttribute('key_field');
  }
  public set keyField(value: string) {
    this._keyField = value;
  }
  public resetKeyField() {
    this._keyField = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyFieldInput() {
    return this._keyField;
  }

  // message_timeout_ms - computed: false, optional: true, required: false
  private _messageTimeoutMs?: number; 
  public get messageTimeoutMs() {
    return this.getNumberAttribute('message_timeout_ms');
  }
  public set messageTimeoutMs(value: number) {
    this._messageTimeoutMs = value;
  }
  public resetMessageTimeoutMs() {
    this._messageTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageTimeoutMsInput() {
    return this._messageTimeoutMs;
  }

  // rate_limit_duration_secs - computed: false, optional: true, required: false
  private _rateLimitDurationSecs?: number; 
  public get rateLimitDurationSecs() {
    return this.getNumberAttribute('rate_limit_duration_secs');
  }
  public set rateLimitDurationSecs(value: number) {
    this._rateLimitDurationSecs = value;
  }
  public resetRateLimitDurationSecs() {
    this._rateLimitDurationSecs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rateLimitDurationSecsInput() {
    return this._rateLimitDurationSecs;
  }

  // rate_limit_num - computed: false, optional: true, required: false
  private _rateLimitNum?: number; 
  public get rateLimitNum() {
    return this.getNumberAttribute('rate_limit_num');
  }
  public set rateLimitNum(value: number) {
    this._rateLimitNum = value;
  }
  public resetRateLimitNum() {
    this._rateLimitNum = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rateLimitNumInput() {
    return this._rateLimitNum;
  }

  // socket_timeout_ms - computed: false, optional: true, required: false
  private _socketTimeoutMs?: number; 
  public get socketTimeoutMs() {
    return this.getNumberAttribute('socket_timeout_ms');
  }
  public set socketTimeoutMs(value: number) {
    this._socketTimeoutMs = value;
  }
  public resetSocketTimeoutMs() {
    this._socketTimeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get socketTimeoutMsInput() {
    return this._socketTimeoutMs;
  }

  // topic - computed: false, optional: false, required: true
  private _topic?: string; 
  public get topic() {
    return this.getStringAttribute('topic');
  }
  public set topic(value: string) {
    this._topic = value;
  }
  // Temporarily expose input value. Use with caution.
  public get topicInput() {
    return this._topic;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationKafkaBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput() {
    return this._buffer.internalValue;
  }

  // librdkafka_option - computed: false, optional: true, required: false
  private _librdkafkaOption = new ObservabilityPipelineConfigSourceKafkaLibrdkafkaOptionList(this, "librdkafka_option", false);
  public get librdkafkaOption() {
    return this._librdkafkaOption;
  }
  public putLibrdkafkaOption(value: ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption[] | cdktn.IResolvable) {
    this._librdkafkaOption.internalValue = value;
  }
  public resetLibrdkafkaOption() {
    this._librdkafkaOption.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get librdkafkaOptionInput(): ObservabilityPipelineConfigDestinationKafkaLibrdkafkaOption[] | cdktn.IResolvable | undefined {
    return this._librdkafkaOption.internalValue;
  }

  // sasl - computed: false, optional: true, required: false
  private _sasl = new ObservabilityPipelineConfigSourceKafkaSaslList(this, "sasl", false);
  public get sasl() {
    return this._sasl;
  }
  public putSasl(value: ObservabilityPipelineConfigDestinationKafkaSasl[] | cdktn.IResolvable) {
    this._sasl.internalValue = value;
  }
  public resetSasl() {
    this._sasl.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get saslInput(): ObservabilityPipelineConfigDestinationKafkaSasl[] | cdktn.IResolvable | undefined {
    return this._sasl.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationKafkaTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationKafkaTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationKafkaList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationKafka[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationKafkaOutputReference {
    return new ObservabilityPipelineConfigDestinationKafkaOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationMicrosoftSentinel {
  /**
  * Azure AD client ID used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_id ObservabilityPipeline#client_id}
  */
  readonly clientId: string;
  /**
  * Name of the environment variable or secret that holds the Azure AD client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#client_secret_key ObservabilityPipeline#client_secret_key}
  */
  readonly clientSecretKey?: string;
  /**
  * Name of the environment variable or secret that holds the Data Collection Endpoint (DCE) URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dce_uri_key ObservabilityPipeline#dce_uri_key}
  */
  readonly dceUriKey?: string;
  /**
  * The immutable ID of the Data Collection Rule (DCR).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dcr_immutable_id ObservabilityPipeline#dcr_immutable_id}
  */
  readonly dcrImmutableId: string;
  /**
  * The name of the Log Analytics table where logs will be sent.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#table ObservabilityPipeline#table}
  */
  readonly table: string;
  /**
  * Azure AD tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tenant_id ObservabilityPipeline#tenant_id}
  */
  readonly tenantId: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationMicrosoftSentinelToTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinel | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret_key: cdktn.stringToTerraform(struct!.clientSecretKey),
    dce_uri_key: cdktn.stringToTerraform(struct!.dceUriKey),
    dcr_immutable_id: cdktn.stringToTerraform(struct!.dcrImmutableId),
    table: cdktn.stringToTerraform(struct!.table),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
  }
}


export function observabilityPipelineConfigDestinationMicrosoftSentinelToHclTerraform(struct?: ObservabilityPipelineConfigDestinationMicrosoftSentinel | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret_key: {
      value: cdktn.stringToHclTerraform(struct!.clientSecretKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dce_uri_key: {
      value: cdktn.stringToHclTerraform(struct!.dceUriKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dcr_immutable_id: {
      value: cdktn.stringToHclTerraform(struct!.dcrImmutableId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table: {
      value: cdktn.stringToHclTerraform(struct!.table),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationMicrosoftSentinelOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationMicrosoftSentinel | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecretKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecretKey = this._clientSecretKey;
    }
    if (this._dceUriKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.dceUriKey = this._dceUriKey;
    }
    if (this._dcrImmutableId !== undefined) {
      hasAnyValues = true;
      internalValueResult.dcrImmutableId = this._dcrImmutableId;
    }
    if (this._table !== undefined) {
      hasAnyValues = true;
      internalValueResult.table = this._table;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationMicrosoftSentinel | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clientId = undefined;
      this._clientSecretKey = undefined;
      this._dceUriKey = undefined;
      this._dcrImmutableId = undefined;
      this._table = undefined;
      this._tenantId = undefined;
      this._buffer.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clientId = value.clientId;
      this._clientSecretKey = value.clientSecretKey;
      this._dceUriKey = value.dceUriKey;
      this._dcrImmutableId = value.dcrImmutableId;
      this._table = value.table;
      this._tenantId = value.tenantId;
      this._buffer.internalValue = value.buffer;
    }
  }

  // client_id - computed: false, optional: false, required: true
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret_key - computed: false, optional: true, required: false
  private _clientSecretKey?: string; 
  public get clientSecretKey() {
    return this.getStringAttribute('client_secret_key');
  }
  public set clientSecretKey(value: string) {
    this._clientSecretKey = value;
  }
  public resetClientSecretKey() {
    this._clientSecretKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretKeyInput() {
    return this._clientSecretKey;
  }

  // dce_uri_key - computed: false, optional: true, required: false
  private _dceUriKey?: string; 
  public get dceUriKey() {
    return this.getStringAttribute('dce_uri_key');
  }
  public set dceUriKey(value: string) {
    this._dceUriKey = value;
  }
  public resetDceUriKey() {
    this._dceUriKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dceUriKeyInput() {
    return this._dceUriKey;
  }

  // dcr_immutable_id - computed: false, optional: false, required: true
  private _dcrImmutableId?: string; 
  public get dcrImmutableId() {
    return this.getStringAttribute('dcr_immutable_id');
  }
  public set dcrImmutableId(value: string) {
    this._dcrImmutableId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dcrImmutableIdInput() {
    return this._dcrImmutableId;
  }

  // table - computed: false, optional: false, required: true
  private _table?: string; 
  public get table() {
    return this.getStringAttribute('table');
  }
  public set table(value: string) {
    this._table = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableInput() {
    return this._table;
  }

  // tenant_id - computed: false, optional: false, required: true
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationMicrosoftSentinelBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationMicrosoftSentinelList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationMicrosoftSentinel[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationMicrosoftSentinelOutputReference {
    return new ObservabilityPipelineConfigDestinationMicrosoftSentinelOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationNewRelicBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationNewRelicBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationNewRelicBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationNewRelicBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationNewRelicBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationNewRelicBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationNewRelicBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationNewRelicBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationNewRelicBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationNewRelicBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationNewRelicBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelicBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationNewRelic {
  /**
  * Name of the environment variable or secret that holds the New Relic account ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#account_id_key ObservabilityPipeline#account_id_key}
  */
  readonly accountIdKey?: string;
  /**
  * Name of the environment variable or secret that holds the New Relic license key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#license_key_key ObservabilityPipeline#license_key_key}
  */
  readonly licenseKeyKey?: string;
  /**
  * The New Relic region.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#region ObservabilityPipeline#region}
  */
  readonly region: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationNewRelicBuffer[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationNewRelicToTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelic | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_id_key: cdktn.stringToTerraform(struct!.accountIdKey),
    license_key_key: cdktn.stringToTerraform(struct!.licenseKeyKey),
    region: cdktn.stringToTerraform(struct!.region),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
  }
}


export function observabilityPipelineConfigDestinationNewRelicToHclTerraform(struct?: ObservabilityPipelineConfigDestinationNewRelic | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_id_key: {
      value: cdktn.stringToHclTerraform(struct!.accountIdKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    license_key_key: {
      value: cdktn.stringToHclTerraform(struct!.licenseKeyKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationNewRelicOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationNewRelic | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountIdKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountIdKey = this._accountIdKey;
    }
    if (this._licenseKeyKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.licenseKeyKey = this._licenseKeyKey;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationNewRelic | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accountIdKey = undefined;
      this._licenseKeyKey = undefined;
      this._region = undefined;
      this._buffer.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accountIdKey = value.accountIdKey;
      this._licenseKeyKey = value.licenseKeyKey;
      this._region = value.region;
      this._buffer.internalValue = value.buffer;
    }
  }

  // account_id_key - computed: false, optional: true, required: false
  private _accountIdKey?: string; 
  public get accountIdKey() {
    return this.getStringAttribute('account_id_key');
  }
  public set accountIdKey(value: string) {
    this._accountIdKey = value;
  }
  public resetAccountIdKey() {
    this._accountIdKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdKeyInput() {
    return this._accountIdKey;
  }

  // license_key_key - computed: false, optional: true, required: false
  private _licenseKeyKey?: string; 
  public get licenseKeyKey() {
    return this.getStringAttribute('license_key_key');
  }
  public set licenseKeyKey(value: string) {
    this._licenseKeyKey = value;
  }
  public resetLicenseKeyKey() {
    this._licenseKeyKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get licenseKeyKeyInput() {
    return this._licenseKeyKey;
  }

  // region - computed: false, optional: false, required: true
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationNewRelicBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationNewRelicBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationNewRelicList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationNewRelic[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationNewRelicOutputReference {
    return new ObservabilityPipelineConfigDestinationNewRelicOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationOpensearchAuth {
  /**
  * Name of the environment variable or secret that holds the OpenSearch password (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * The authentication strategy to use. Valid values are `basic`, `aws`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#strategy ObservabilityPipeline#strategy}
  */
  readonly strategy: string;
  /**
  * Name of the environment variable or secret that holds the OpenSearch username (used when `strategy` is `basic`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
}

export function observabilityPipelineConfigDestinationOpensearchAuthToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseAuthToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpensearchAuthToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchAuth | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpensearchBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationOpensearchBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpensearchBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpensearchBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationOpensearchBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpensearchBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpensearchBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationOpensearchBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationOpensearchBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationOpensearchBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpensearchBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpensearchDataStream {
  /**
  * The data stream dataset for your logs. This groups logs by their source or application.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dataset ObservabilityPipeline#dataset}
  */
  readonly dataset?: string;
  /**
  * The data stream type for your logs. This determines how logs are categorized within the data stream.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#dtype ObservabilityPipeline#dtype}
  */
  readonly dtype?: string;
  /**
  * The data stream namespace for your logs. This separates logs into different environments or domains.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#namespace ObservabilityPipeline#namespace}
  */
  readonly namespace?: string;
}

export function observabilityPipelineConfigDestinationOpensearchDataStreamToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchDataStream | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dataset: cdktn.stringToTerraform(struct!.dataset),
    dtype: cdktn.stringToTerraform(struct!.dtype),
    namespace: cdktn.stringToTerraform(struct!.namespace),
  }
}


export function observabilityPipelineConfigDestinationOpensearchDataStreamToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearchDataStream | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dataset: {
      value: cdktn.stringToHclTerraform(struct!.dataset),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dtype: {
      value: cdktn.stringToHclTerraform(struct!.dtype),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    namespace: {
      value: cdktn.stringToHclTerraform(struct!.namespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationOpensearchDataStreamOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationOpensearchDataStream | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataset !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataset = this._dataset;
    }
    if (this._dtype !== undefined) {
      hasAnyValues = true;
      internalValueResult.dtype = this._dtype;
    }
    if (this._namespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.namespace = this._namespace;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationOpensearchDataStream | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._dataset = undefined;
      this._dtype = undefined;
      this._namespace = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._dataset = value.dataset;
      this._dtype = value.dtype;
      this._namespace = value.namespace;
    }
  }

  // dataset - computed: false, optional: true, required: false
  private _dataset?: string; 
  public get dataset() {
    return this.getStringAttribute('dataset');
  }
  public set dataset(value: string) {
    this._dataset = value;
  }
  public resetDataset() {
    this._dataset = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetInput() {
    return this._dataset;
  }

  // dtype - computed: false, optional: true, required: false
  private _dtype?: string; 
  public get dtype() {
    return this.getStringAttribute('dtype');
  }
  public set dtype(value: string) {
    this._dtype = value;
  }
  public resetDtype() {
    this._dtype = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dtypeInput() {
    return this._dtype;
  }

  // namespace - computed: false, optional: true, required: false
  private _namespace?: string; 
  public get namespace() {
    return this.getStringAttribute('namespace');
  }
  public set namespace(value: string) {
    this._namespace = value;
  }
  public resetNamespace() {
    this._namespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namespaceInput() {
    return this._namespace;
  }
}

export class ObservabilityPipelineConfigDestinationOpensearchDataStreamList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationOpensearchDataStream[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationOpensearchDataStreamOutputReference {
    return new ObservabilityPipelineConfigDestinationOpensearchDataStreamOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationOpensearch {
  /**
  * The index or datastream to write logs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#bulk_index ObservabilityPipeline#bulk_index}
  */
  readonly bulkIndex?: string;
  /**
  * Name of the environment variable or secret that holds the OpenSearch endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth ObservabilityPipeline#auth}
  */
  readonly auth?: ObservabilityPipelineConfigDestinationOpensearchAuth[] | cdktn.IResolvable;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationOpensearchBuffer[] | cdktn.IResolvable;
  /**
  * data_stream block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#data_stream ObservabilityPipeline#data_stream}
  */
  readonly dataStream?: ObservabilityPipelineConfigDestinationOpensearchDataStream[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationOpensearchToTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bulk_index: cdktn.stringToTerraform(struct!.bulkIndex),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    auth: cdktn.listMapper(observabilityPipelineConfigDestinationClickhouseAuthToTerraform, true)(struct!.auth),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    data_stream: cdktn.listMapper(observabilityPipelineConfigDestinationOpensearchDataStreamToTerraform, true)(struct!.dataStream),
  }
}


export function observabilityPipelineConfigDestinationOpensearchToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpensearch | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bulk_index: {
      value: cdktn.stringToHclTerraform(struct!.bulkIndex),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationClickhouseAuthToHclTerraform, true)(struct!.auth),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationClickhouseAuthList",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    data_stream: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationOpensearchDataStreamToHclTerraform, true)(struct!.dataStream),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationOpensearchDataStreamList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationOpensearchOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationOpensearch | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bulkIndex !== undefined) {
      hasAnyValues = true;
      internalValueResult.bulkIndex = this._bulkIndex;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._auth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.auth = this._auth?.internalValue;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._dataStream?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataStream = this._dataStream?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationOpensearch | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bulkIndex = undefined;
      this._endpointUrlKey = undefined;
      this._auth.internalValue = undefined;
      this._buffer.internalValue = undefined;
      this._dataStream.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bulkIndex = value.bulkIndex;
      this._endpointUrlKey = value.endpointUrlKey;
      this._auth.internalValue = value.auth;
      this._buffer.internalValue = value.buffer;
      this._dataStream.internalValue = value.dataStream;
    }
  }

  // bulk_index - computed: false, optional: true, required: false
  private _bulkIndex?: string; 
  public get bulkIndex() {
    return this.getStringAttribute('bulk_index');
  }
  public set bulkIndex(value: string) {
    this._bulkIndex = value;
  }
  public resetBulkIndex() {
    this._bulkIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bulkIndexInput() {
    return this._bulkIndex;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // auth - computed: false, optional: true, required: false
  private _auth = new ObservabilityPipelineConfigDestinationClickhouseAuthList(this, "auth", false);
  public get auth() {
    return this._auth;
  }
  public putAuth(value: ObservabilityPipelineConfigDestinationOpensearchAuth[] | cdktn.IResolvable) {
    this._auth.internalValue = value;
  }
  public resetAuth() {
    this._auth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authInput(): ObservabilityPipelineConfigDestinationOpensearchAuth[] | cdktn.IResolvable | undefined {
    return this._auth.internalValue;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationOpensearchBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationOpensearchBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // data_stream - computed: false, optional: true, required: false
  private _dataStream = new ObservabilityPipelineConfigDestinationOpensearchDataStreamList(this, "data_stream", false);
  public get dataStream() {
    return this._dataStream;
  }
  public putDataStream(value: ObservabilityPipelineConfigDestinationOpensearchDataStream[] | cdktn.IResolvable) {
    this._dataStream.internalValue = value;
  }
  public resetDataStream() {
    this._dataStream.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataStreamInput() {
    return this._dataStream.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationOpensearchList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationOpensearch[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationOpensearchOutputReference {
    return new ObservabilityPipelineConfigDestinationOpensearchOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationOpentelemetryBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpentelemetryBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpentelemetryBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationOpentelemetryBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationOpentelemetryBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpentelemetryBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpentelemetryTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationOpentelemetryTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationOpentelemetryTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetryTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationOpentelemetry {
  /**
  * Environment variable name containing the URI of the OTLP HTTP endpoint to send metrics or traces to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#http_client_uri_key ObservabilityPipeline#http_client_uri_key}
  */
  readonly httpClientUriKey?: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationOpentelemetryBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationOpentelemetryTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationOpentelemetryToTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    http_client_uri_key: cdktn.stringToTerraform(struct!.httpClientUriKey),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationOpentelemetryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationOpentelemetry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    http_client_uri_key: {
      value: cdktn.stringToHclTerraform(struct!.httpClientUriKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationOpentelemetryOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationOpentelemetry | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._httpClientUriKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpClientUriKey = this._httpClientUriKey;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationOpentelemetry | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._httpClientUriKey = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._httpClientUriKey = value.httpClientUriKey;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // http_client_uri_key - computed: false, optional: true, required: false
  private _httpClientUriKey?: string; 
  public get httpClientUriKey() {
    return this.getStringAttribute('http_client_uri_key');
  }
  public set httpClientUriKey(value: string) {
    this._httpClientUriKey = value;
  }
  public resetHttpClientUriKey() {
    this._httpClientUriKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientUriKeyInput() {
    return this._httpClientUriKey;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationOpentelemetryBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationOpentelemetryBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationOpentelemetryTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationOpentelemetryTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationOpentelemetryList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationOpentelemetry[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationOpentelemetryOutputReference {
    return new ObservabilityPipelineConfigDestinationOpentelemetryOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
  /**
  * Server name to use for Server Name Indication (SNI) and to verify against the certificate presented by the remote host. Use this when the address you connect to doesn't match the certificate's Common Name or Subject Alternative Name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#server_name ObservabilityPipeline#server_name}
  */
  readonly serverName?: string;
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceHttpClientTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationPrometheusRemoteWrite {
  /**
  * The authentication strategy to use for outgoing Prometheus Remote Write requests. Valid values are `none`, `basic`, `bearer`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#auth_strategy ObservabilityPipeline#auth_strategy}
  */
  readonly authStrategy?: string;
  /**
  * The default namespace to prefix onto metric names that don't already have one.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#default_namespace ObservabilityPipeline#default_namespace}
  */
  readonly defaultNamespace?: string;
  /**
  * Name of the environment variable or secret that holds the Prometheus Remote Write endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * Name of the environment variable or secret that holds the password. Used when `auth_strategy` is `basic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#password_key ObservabilityPipeline#password_key}
  */
  readonly passwordKey?: string;
  /**
  * The tenant ID to include with outgoing requests. Used by multi-tenant Prometheus Remote Write receivers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tenant_id ObservabilityPipeline#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * Name of the environment variable or secret that holds the bearer token. Used when `auth_strategy` is `bearer`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#token_key ObservabilityPipeline#token_key}
  */
  readonly tokenKey?: string;
  /**
  * Name of the environment variable or secret that holds the username. Used when `auth_strategy` is `basic`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#username_key ObservabilityPipeline#username_key}
  */
  readonly usernameKey?: string;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationPrometheusRemoteWriteToTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWrite | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_strategy: cdktn.stringToTerraform(struct!.authStrategy),
    default_namespace: cdktn.stringToTerraform(struct!.defaultNamespace),
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    password_key: cdktn.stringToTerraform(struct!.passwordKey),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    token_key: cdktn.stringToTerraform(struct!.tokenKey),
    username_key: cdktn.stringToTerraform(struct!.usernameKey),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceHttpClientTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationPrometheusRemoteWriteToHclTerraform(struct?: ObservabilityPipelineConfigDestinationPrometheusRemoteWrite | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_strategy: {
      value: cdktn.stringToHclTerraform(struct!.authStrategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    default_namespace: {
      value: cdktn.stringToHclTerraform(struct!.defaultNamespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password_key: {
      value: cdktn.stringToHclTerraform(struct!.passwordKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_key: {
      value: cdktn.stringToHclTerraform(struct!.tokenKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username_key: {
      value: cdktn.stringToHclTerraform(struct!.usernameKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceHttpClientTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceHttpClientTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationPrometheusRemoteWriteOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationPrometheusRemoteWrite | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authStrategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.authStrategy = this._authStrategy;
    }
    if (this._defaultNamespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultNamespace = this._defaultNamespace;
    }
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._passwordKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordKey = this._passwordKey;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._tokenKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenKey = this._tokenKey;
    }
    if (this._usernameKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameKey = this._usernameKey;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationPrometheusRemoteWrite | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authStrategy = undefined;
      this._defaultNamespace = undefined;
      this._endpointUrlKey = undefined;
      this._passwordKey = undefined;
      this._tenantId = undefined;
      this._tokenKey = undefined;
      this._usernameKey = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authStrategy = value.authStrategy;
      this._defaultNamespace = value.defaultNamespace;
      this._endpointUrlKey = value.endpointUrlKey;
      this._passwordKey = value.passwordKey;
      this._tenantId = value.tenantId;
      this._tokenKey = value.tokenKey;
      this._usernameKey = value.usernameKey;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // auth_strategy - computed: false, optional: true, required: false
  private _authStrategy?: string; 
  public get authStrategy() {
    return this.getStringAttribute('auth_strategy');
  }
  public set authStrategy(value: string) {
    this._authStrategy = value;
  }
  public resetAuthStrategy() {
    this._authStrategy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authStrategyInput() {
    return this._authStrategy;
  }

  // default_namespace - computed: false, optional: true, required: false
  private _defaultNamespace?: string; 
  public get defaultNamespace() {
    return this.getStringAttribute('default_namespace');
  }
  public set defaultNamespace(value: string) {
    this._defaultNamespace = value;
  }
  public resetDefaultNamespace() {
    this._defaultNamespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultNamespaceInput() {
    return this._defaultNamespace;
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // password_key - computed: false, optional: true, required: false
  private _passwordKey?: string; 
  public get passwordKey() {
    return this.getStringAttribute('password_key');
  }
  public set passwordKey(value: string) {
    this._passwordKey = value;
  }
  public resetPasswordKey() {
    this._passwordKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordKeyInput() {
    return this._passwordKey;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // token_key - computed: false, optional: true, required: false
  private _tokenKey?: string; 
  public get tokenKey() {
    return this.getStringAttribute('token_key');
  }
  public set tokenKey(value: string) {
    this._tokenKey = value;
  }
  public resetTokenKey() {
    this._tokenKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenKeyInput() {
    return this._tokenKey;
  }

  // username_key - computed: false, optional: true, required: false
  private _usernameKey?: string; 
  public get usernameKey() {
    return this.getStringAttribute('username_key');
  }
  public set usernameKey(value: string) {
    this._usernameKey = value;
  }
  public resetUsernameKey() {
    this._usernameKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameKeyInput() {
    return this._usernameKey;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationPrometheusRemoteWriteBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceHttpClientTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationPrometheusRemoteWriteTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationPrometheusRemoteWriteList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationPrometheusRemoteWrite[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationPrometheusRemoteWriteOutputReference {
    return new ObservabilityPipelineConfigDestinationPrometheusRemoteWriteOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationRsyslogBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationRsyslogBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationRsyslogBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationRsyslogBufferMemory {
  /**
  * Maximum events for the memory buffer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_events ObservabilityPipeline#max_events}
  */
  readonly maxEvents?: number;
  /**
  * Maximum size of the memory buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationRsyslogBufferMemoryToTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToTerraform(struct);
}

export function observabilityPipelineConfigDestinationRsyslogBufferMemoryToHclTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBufferMemory | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferMemoryToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationRsyslogBuffer {
  /**
  * disk block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#disk ObservabilityPipeline#disk}
  */
  readonly disk?: ObservabilityPipelineConfigDestinationRsyslogBufferDisk[] | cdktn.IResolvable;
  /**
  * memory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#memory ObservabilityPipeline#memory}
  */
  readonly memory?: ObservabilityPipelineConfigDestinationRsyslogBufferMemory[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationRsyslogBufferToTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToTerraform(struct);
}

export function observabilityPipelineConfigDestinationRsyslogBufferToHclTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogBuffer | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationRsyslogTls {
  /**
  * Path to the Certificate Authority (CA) file used to validate the server's TLS certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#ca_file ObservabilityPipeline#ca_file}
  */
  readonly caFile?: string;
  /**
  * Path to the TLS client certificate file used to authenticate the pipeline component with upstream or downstream services.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#crt_file ObservabilityPipeline#crt_file}
  */
  readonly crtFile: string;
  /**
  * Path to the private key file associated with the TLS client certificate. Used for mutual TLS authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_file ObservabilityPipeline#key_file}
  */
  readonly keyFile?: string;
  /**
  * Name of the environment variable or secret that holds the passphrase for the private key file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#key_pass_key ObservabilityPipeline#key_pass_key}
  */
  readonly keyPassKey?: string;
}

export function observabilityPipelineConfigDestinationRsyslogTlsToTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToTerraform(struct);
}

export function observabilityPipelineConfigDestinationRsyslogTlsToHclTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslogTls | cdktn.IResolvable): any {
  return observabilityPipelineConfigSourceKafkaTlsToHclTerraform(struct);
}
export interface ObservabilityPipelineConfigDestinationRsyslog {
  /**
  * Name of the environment variable or secret that holds the rsyslog endpoint URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#endpoint_url_key ObservabilityPipeline#endpoint_url_key}
  */
  readonly endpointUrlKey?: string;
  /**
  * Optional socket keepalive duration in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#keepalive ObservabilityPipeline#keepalive}
  */
  readonly keepalive?: number;
  /**
  * buffer block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#buffer ObservabilityPipeline#buffer}
  */
  readonly buffer?: ObservabilityPipelineConfigDestinationRsyslogBuffer[] | cdktn.IResolvable;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#tls ObservabilityPipeline#tls}
  */
  readonly tls?: ObservabilityPipelineConfigDestinationRsyslogTls[] | cdktn.IResolvable;
}

export function observabilityPipelineConfigDestinationRsyslogToTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslog | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint_url_key: cdktn.stringToTerraform(struct!.endpointUrlKey),
    keepalive: cdktn.numberToTerraform(struct!.keepalive),
    buffer: cdktn.listMapper(observabilityPipelineConfigDestinationKafkaBufferToTerraform, true)(struct!.buffer),
    tls: cdktn.listMapper(observabilityPipelineConfigSourceKafkaTlsToTerraform, true)(struct!.tls),
  }
}


export function observabilityPipelineConfigDestinationRsyslogToHclTerraform(struct?: ObservabilityPipelineConfigDestinationRsyslog | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint_url_key: {
      value: cdktn.stringToHclTerraform(struct!.endpointUrlKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    keepalive: {
      value: cdktn.numberToHclTerraform(struct!.keepalive),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    buffer: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigDestinationKafkaBufferToHclTerraform, true)(struct!.buffer),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigDestinationKafkaBufferList",
    },
    tls: {
      value: cdktn.listMapperHcl(observabilityPipelineConfigSourceKafkaTlsToHclTerraform, true)(struct!.tls),
      isBlock: true,
      type: "list",
      storageClassType: "ObservabilityPipelineConfigSourceKafkaTlsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ObservabilityPipelineConfigDestinationRsyslogOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ObservabilityPipelineConfigDestinationRsyslog | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpointUrlKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointUrlKey = this._endpointUrlKey;
    }
    if (this._keepalive !== undefined) {
      hasAnyValues = true;
      internalValueResult.keepalive = this._keepalive;
    }
    if (this._buffer?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.buffer = this._buffer?.internalValue;
    }
    if (this._tls?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tls = this._tls?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ObservabilityPipelineConfigDestinationRsyslog | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._endpointUrlKey = undefined;
      this._keepalive = undefined;
      this._buffer.internalValue = undefined;
      this._tls.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._endpointUrlKey = value.endpointUrlKey;
      this._keepalive = value.keepalive;
      this._buffer.internalValue = value.buffer;
      this._tls.internalValue = value.tls;
    }
  }

  // endpoint_url_key - computed: false, optional: true, required: false
  private _endpointUrlKey?: string; 
  public get endpointUrlKey() {
    return this.getStringAttribute('endpoint_url_key');
  }
  public set endpointUrlKey(value: string) {
    this._endpointUrlKey = value;
  }
  public resetEndpointUrlKey() {
    this._endpointUrlKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointUrlKeyInput() {
    return this._endpointUrlKey;
  }

  // keepalive - computed: false, optional: true, required: false
  private _keepalive?: number; 
  public get keepalive() {
    return this.getNumberAttribute('keepalive');
  }
  public set keepalive(value: number) {
    this._keepalive = value;
  }
  public resetKeepalive() {
    this._keepalive = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keepaliveInput() {
    return this._keepalive;
  }

  // buffer - computed: false, optional: true, required: false
  private _buffer = new ObservabilityPipelineConfigDestinationKafkaBufferList(this, "buffer", false);
  public get buffer() {
    return this._buffer;
  }
  public putBuffer(value: ObservabilityPipelineConfigDestinationRsyslogBuffer[] | cdktn.IResolvable) {
    this._buffer.internalValue = value;
  }
  public resetBuffer() {
    this._buffer.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bufferInput(): ObservabilityPipelineConfigDestinationRsyslogBuffer[] | cdktn.IResolvable | undefined {
    return this._buffer.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ObservabilityPipelineConfigSourceKafkaTlsList(this, "tls", false);
  public get tls() {
    return this._tls;
  }
  public putTls(value: ObservabilityPipelineConfigDestinationRsyslogTls[] | cdktn.IResolvable) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput(): ObservabilityPipelineConfigDestinationRsyslogTls[] | cdktn.IResolvable | undefined {
    return this._tls.internalValue;
  }
}

export class ObservabilityPipelineConfigDestinationRsyslogList extends cdktn.ComplexList {
  public internalValue? : ObservabilityPipelineConfigDestinationRsyslog[] | cdktn.IResolvable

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
  public get(index: number): ObservabilityPipelineConfigDestinationRsyslogOutputReference {
    return new ObservabilityPipelineConfigDestinationRsyslogOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ObservabilityPipelineConfigDestinationSentinelOneBufferDisk {
  /**
  * Maximum size of the disk buffer (in bytes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#max_size ObservabilityPipeline#max_size}
  */
  readonly maxSize?: number;
  /**
  * Behavior when the buffer is full. Valid values are `block` or `drop_newest`. Defaults to `"block"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/observability_pipeline#when_full ObservabilityPipeline#when_full}
  */
  readonly whenFull?: string;
}

export function observabilityPipelineConfigDestinationSentinelOneBufferDiskToTerraform(struct?: ObservabilityPipelineConfigDestinationSentinelOneBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToTerraform(struct);
}

export function observabilityPipelineConfigDestinationSentinelOneBufferDiskToHclTerraform(struct?: ObservabilityPipelineConfigDestinationSentinelOneBufferDisk | cdktn.IResolvable): any {
  return observabilityPipelineConfigDestinationKafkaBufferDiskToHclTerraform(struct);
}
