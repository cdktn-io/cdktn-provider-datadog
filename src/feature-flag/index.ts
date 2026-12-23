/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface FeatureFlagConfig extends cdktn.TerraformMetaArguments {
  /**
  * Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag. Must match a key in variants. When omitted, creation uses the API's implicit default: the true variant for BOOLEAN flags (the Datadog UI instead starts new BOOLEAN flags on false), otherwise the alphabetically first variant key. Applies only at creation: environments created later don't use it, and each environment's default is then managed in Datadog. Changing it, or adding it to a flag that already exists, fails at plan time; the flag is never replaced. Removing it from the configuration changes nothing; state keeps the value used at creation. It is not returned by Datadog, so import leaves it unset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#default_variant_key FeatureFlag#default_variant_key}
  */
  readonly defaultVariantKey?: string;
  /**
  * Description of the flag. Removing this attribute clears it. Defaults to `""`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#description FeatureFlag#description}
  */
  readonly description?: string;
  /**
  * SDK availability. When omitted, creation uses the server default and updates preserve the current availability. Valid values are `ALL`, `CLIENT`, `SERVER`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#distribution_channel FeatureFlag#distribution_channel}
  */
  readonly distributionChannel?: string;
  /**
  * JSON schema for JSON-type variant values. Removing this attribute clears the schema.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#json_schema FeatureFlag#json_schema}
  */
  readonly jsonSchema?: string;
  /**
  * Stable flag key used by applications. Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#key FeatureFlag#key}
  */
  readonly key: string;
  /**
  * Display name of the flag. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name FeatureFlag#name}
  */
  readonly name: string;
  /**
  * Whether UI changes to this flag require approval. When omitted, creation uses the server default and updates preserve the current setting. Terraform applies synchronously using the caller's approval override permission, even when this setting is true. Disabling approval requires approval override permission.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#require_approval FeatureFlag#require_approval}
  */
  readonly requireApproval?: boolean | cdktn.IResolvable;
  /**
  * Complete set of tags, including any `team:<team-handle>` tag that sets the owning team. Removing this attribute clears all tags, including the owning team.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#tags FeatureFlag#tags}
  */
  readonly tags?: string[];
  /**
  * Variant value type. Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. Valid values are `BOOLEAN`, `INTEGER`, `NUMERIC`, `STRING`, `JSON`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value_type FeatureFlag#value_type}
  */
  readonly valueType: string;
  /**
  * Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes). Boolean flags require one true and one false variant. Use the optional default_variant_key to choose the initial default variant of the environments that exist at creation. A name cannot move from one existing variant to another in the same apply (for example, swapping two names); rename through an unused name in separate applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#variants FeatureFlag#variants}
  */
  readonly variants: { [key: string]: FeatureFlagVariants } | cdktn.IResolvable;
}
export interface FeatureFlagVariants {
  /**
  * Unique, nonempty display name within the flag, at most 200 UTF-8 bytes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name FeatureFlag#name}
  */
  readonly name: string;
  /**
  * JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value FeatureFlag#value}
  */
  readonly value: string;
}

export function featureFlagVariantsToTerraform(struct?: FeatureFlagVariants | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function featureFlagVariantsToHclTerraform(struct?: FeatureFlagVariants | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class FeatureFlagVariantsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): FeatureFlagVariants | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: FeatureFlagVariants | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._value = value.value;
    }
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

  // value - computed: false, optional: false, required: true
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class FeatureFlagVariantsMap extends cdktn.ComplexMap {
  public internalValue? : { [key: string]: FeatureFlagVariants } | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute);
  }

  /**
  * @param key the key of the item to return
  */
  public get(key: string): FeatureFlagVariantsOutputReference {
    return new FeatureFlagVariantsOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag datadog_feature_flag}
*/
export class FeatureFlag extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_feature_flag";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the FeatureFlag to import
  * @param importFromId The id of the existing FeatureFlag that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the FeatureFlag to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_feature_flag", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag datadog_feature_flag} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options FeatureFlagConfig
  */
  public constructor(scope: Construct, id: string, config: FeatureFlagConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_feature_flag',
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
    this._defaultVariantKey = config.defaultVariantKey;
    this._description = config.description;
    this._distributionChannel = config.distributionChannel;
    this._jsonSchema = config.jsonSchema;
    this._key = config.key;
    this._name = config.name;
    this._requireApproval = config.requireApproval;
    this._tags = config.tags;
    this._valueType = config.valueType;
    this._variants.internalValue = config.variants;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // archived - computed: true, optional: false, required: false
  public get archived() {
    return this.getBooleanAttribute('archived');
  }

  // default_variant_key - computed: true, optional: true, required: false
  private _defaultVariantKey?: string; 
  public get defaultVariantKey() {
    return this.getStringAttribute('default_variant_key');
  }
  public set defaultVariantKey(value: string) {
    this._defaultVariantKey = value;
  }
  public resetDefaultVariantKey() {
    this._defaultVariantKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultVariantKeyInput() {
    return this._defaultVariantKey;
  }

  // description - computed: true, optional: true, required: false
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

  // distribution_channel - computed: true, optional: true, required: false
  private _distributionChannel?: string; 
  public get distributionChannel() {
    return this.getStringAttribute('distribution_channel');
  }
  public set distributionChannel(value: string) {
    this._distributionChannel = value;
  }
  public resetDistributionChannel() {
    this._distributionChannel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get distributionChannelInput() {
    return this._distributionChannel;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // json_schema - computed: false, optional: true, required: false
  private _jsonSchema?: string; 
  public get jsonSchema() {
    return this.getStringAttribute('json_schema');
  }
  public set jsonSchema(value: string) {
    this._jsonSchema = value;
  }
  public resetJsonSchema() {
    this._jsonSchema = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonSchemaInput() {
    return this._jsonSchema;
  }

  // key - computed: false, optional: false, required: true
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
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

  // require_approval - computed: true, optional: true, required: false
  private _requireApproval?: boolean | cdktn.IResolvable; 
  public get requireApproval() {
    return this.getBooleanAttribute('require_approval');
  }
  public set requireApproval(value: boolean | cdktn.IResolvable) {
    this._requireApproval = value;
  }
  public resetRequireApproval() {
    this._requireApproval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requireApprovalInput() {
    return this._requireApproval;
  }

  // tags - computed: true, optional: true, required: false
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

  // terraform_managed - computed: true, optional: false, required: false
  public get terraformManaged() {
    return this.getBooleanAttribute('terraform_managed');
  }

  // value_type - computed: false, optional: false, required: true
  private _valueType?: string; 
  public get valueType() {
    return this.getStringAttribute('value_type');
  }
  public set valueType(value: string) {
    this._valueType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueTypeInput() {
    return this._valueType;
  }

  // variants - computed: false, optional: false, required: true
  private _variants = new FeatureFlagVariantsMap(this, "variants");
  public get variants() {
    return this._variants;
  }
  public putVariants(value: { [key: string]: FeatureFlagVariants } | cdktn.IResolvable) {
    this._variants.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get variantsInput() {
    return this._variants.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      default_variant_key: cdktn.stringToTerraform(this._defaultVariantKey),
      description: cdktn.stringToTerraform(this._description),
      distribution_channel: cdktn.stringToTerraform(this._distributionChannel),
      json_schema: cdktn.stringToTerraform(this._jsonSchema),
      key: cdktn.stringToTerraform(this._key),
      name: cdktn.stringToTerraform(this._name),
      require_approval: cdktn.booleanToTerraform(this._requireApproval),
      tags: cdktn.listMapper(cdktn.stringToTerraform, false)(this._tags),
      value_type: cdktn.stringToTerraform(this._valueType),
      variants: cdktn.hashMapper(featureFlagVariantsToTerraform)(this._variants.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      default_variant_key: {
        value: cdktn.stringToHclTerraform(this._defaultVariantKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      distribution_channel: {
        value: cdktn.stringToHclTerraform(this._distributionChannel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      json_schema: {
        value: cdktn.stringToHclTerraform(this._jsonSchema),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      key: {
        value: cdktn.stringToHclTerraform(this._key),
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
      require_approval: {
        value: cdktn.booleanToHclTerraform(this._requireApproval),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      tags: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._tags),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      value_type: {
        value: cdktn.stringToHclTerraform(this._valueType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      variants: {
        value: cdktn.hashMapperHcl(featureFlagVariantsToHclTerraform)(this._variants.internalValue),
        isBlock: true,
        type: "map",
        storageClassType: "FeatureFlagVariantsMap",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
