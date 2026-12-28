# `featureFlag` Submodule <a name="`featureFlag` Submodule" id="@cdktn/provider-datadog.featureFlag"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FeatureFlag <a name="FeatureFlag" id="@cdktn/provider-datadog.featureFlag.FeatureFlag"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag | datadog_feature_flag}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlag(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  key: str,
  name: str,
  value_type: str,
  variants: IResolvable | typing.Mapping[FeatureFlagVariants],
  default_variant_key: str = None,
  description: str = None,
  distribution_channel: str = None,
  json_schema: str = None,
  require_approval: bool | IResolvable = None,
  tags: typing.List[str] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.key">key</a></code> | <code>str</code> | Stable flag key used by applications. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.name">name</a></code> | <code>str</code> | Display name of the flag. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.valueType">value_type</a></code> | <code>str</code> | Variant value type. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.variants">variants</a></code> | <code>cdktn.IResolvable \| typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]</code> | Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes). |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.defaultVariantKey">default_variant_key</a></code> | <code>str</code> | Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.description">description</a></code> | <code>str</code> | Description of the flag. Removing this attribute clears it. Defaults to `""`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.distributionChannel">distribution_channel</a></code> | <code>str</code> | SDK availability. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.jsonSchema">json_schema</a></code> | <code>str</code> | JSON schema for JSON-type variant values. Removing this attribute clears the schema. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.requireApproval">require_approval</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether UI changes to this flag require approval. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.tags">tags</a></code> | <code>typing.List[str]</code> | Complete set of tags, including any `team:<team-handle>` tag that sets the owning team. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.key"></a>

- *Type:* str

Stable flag key used by applications.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#key | FeatureFlag#key}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.name"></a>

- *Type:* str

Display name of the flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `value_type`<sup>Required</sup> <a name="value_type" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.valueType"></a>

- *Type:* str

Variant value type.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. Valid values are `BOOLEAN`, `INTEGER`, `NUMERIC`, `STRING`, `JSON`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value_type | FeatureFlag#value_type}

---

##### `variants`<sup>Required</sup> <a name="variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.variants"></a>

- *Type:* cdktn.IResolvable | typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]

Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes).

Boolean flags require one true and one false variant. Use the optional default_variant_key to choose the initial default variant of the environments that exist at creation. A name cannot move from one existing variant to another in the same apply (for example, swapping two names); rename through an unused name in separate applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#variants | FeatureFlag#variants}

---

##### `default_variant_key`<sup>Optional</sup> <a name="default_variant_key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.defaultVariantKey"></a>

- *Type:* str

Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag.

Must match a key in variants. When omitted, creation uses the API's implicit default: the true variant for BOOLEAN flags (the Datadog UI instead starts new BOOLEAN flags on false), otherwise the alphabetically first variant key. Applies only at creation: environments created later don't use it, and each environment's default is then managed in Datadog. Changing it, or adding it to a flag that already exists, fails at plan time; the flag is never replaced. Removing it from the configuration changes nothing; state keeps the value used at creation. It is not returned by Datadog, so import leaves it unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#default_variant_key | FeatureFlag#default_variant_key}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.description"></a>

- *Type:* str

Description of the flag. Removing this attribute clears it. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#description | FeatureFlag#description}

---

##### `distribution_channel`<sup>Optional</sup> <a name="distribution_channel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.distributionChannel"></a>

- *Type:* str

SDK availability.

When omitted, creation uses the server default and updates preserve the current availability. Valid values are `ALL`, `CLIENT`, `SERVER`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#distribution_channel | FeatureFlag#distribution_channel}

---

##### `json_schema`<sup>Optional</sup> <a name="json_schema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.jsonSchema"></a>

- *Type:* str

JSON schema for JSON-type variant values. Removing this attribute clears the schema.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#json_schema | FeatureFlag#json_schema}

---

##### `require_approval`<sup>Optional</sup> <a name="require_approval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.requireApproval"></a>

- *Type:* bool | cdktn.IResolvable

Whether UI changes to this flag require approval.

When omitted, creation uses the server default and updates preserve the current setting. Terraform applies synchronously using the caller's approval override permission, even when this setting is true. Disabling approval requires approval override permission.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#require_approval | FeatureFlag#require_approval}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.tags"></a>

- *Type:* typing.List[str]

Complete set of tags, including any `team:<team-handle>` tag that sets the owning team.

Removing this attribute clears all tags, including the owning team.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#tags | FeatureFlag#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants">put_variants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey">reset_default_variant_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel">reset_distribution_channel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema">reset_json_schema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval">reset_require_approval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_variants` <a name="put_variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants"></a>

```python
def put_variants(
  value: IResolvable | typing.Mapping[FeatureFlagVariants]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]

---

##### `reset_default_variant_key` <a name="reset_default_variant_key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey"></a>

```python
def reset_default_variant_key() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_distribution_channel` <a name="reset_distribution_channel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel"></a>

```python
def reset_distribution_channel() -> None
```

##### `reset_json_schema` <a name="reset_json_schema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema"></a>

```python
def reset_json_schema() -> None
```

##### `reset_require_approval` <a name="reset_require_approval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval"></a>

```python
def reset_require_approval() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlag.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlag.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlag.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlag.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the FeatureFlag to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing FeatureFlag that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the FeatureFlag to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived">archived</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged">terraform_managed</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants">variants</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput">default_variant_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput">distribution_channel_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput">json_schema_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput">require_approval_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput">tags_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput">value_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput">variants_input</a></code> | <code>cdktn.IResolvable \| typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey">default_variant_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel">distribution_channel</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema">json_schema</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval">require_approval</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags">tags</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType">value_type</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `archived`<sup>Required</sup> <a name="archived" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived"></a>

```python
archived: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `terraform_managed`<sup>Required</sup> <a name="terraform_managed" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged"></a>

```python
terraform_managed: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `variants`<sup>Required</sup> <a name="variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants"></a>

```python
variants: FeatureFlagVariantsMap
```

- *Type:* <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a>

---

##### `default_variant_key_input`<sup>Optional</sup> <a name="default_variant_key_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput"></a>

```python
default_variant_key_input: str
```

- *Type:* str

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `distribution_channel_input`<sup>Optional</sup> <a name="distribution_channel_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput"></a>

```python
distribution_channel_input: str
```

- *Type:* str

---

##### `json_schema_input`<sup>Optional</sup> <a name="json_schema_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput"></a>

```python
json_schema_input: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `require_approval_input`<sup>Optional</sup> <a name="require_approval_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput"></a>

```python
require_approval_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput"></a>

```python
tags_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value_type_input`<sup>Optional</sup> <a name="value_type_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput"></a>

```python
value_type_input: str
```

- *Type:* str

---

##### `variants_input`<sup>Optional</sup> <a name="variants_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput"></a>

```python
variants_input: IResolvable | typing.Mapping[FeatureFlagVariants]
```

- *Type:* cdktn.IResolvable | typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]

---

##### `default_variant_key`<sup>Required</sup> <a name="default_variant_key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey"></a>

```python
default_variant_key: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `distribution_channel`<sup>Required</sup> <a name="distribution_channel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel"></a>

```python
distribution_channel: str
```

- *Type:* str

---

##### `json_schema`<sup>Required</sup> <a name="json_schema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema"></a>

```python
json_schema: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `require_approval`<sup>Required</sup> <a name="require_approval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval"></a>

```python
require_approval: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags"></a>

```python
tags: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value_type`<sup>Required</sup> <a name="value_type" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### FeatureFlagConfig <a name="FeatureFlagConfig" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.Initializer"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlagConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  key: str,
  name: str,
  value_type: str,
  variants: IResolvable | typing.Mapping[FeatureFlagVariants],
  default_variant_key: str = None,
  description: str = None,
  distribution_channel: str = None,
  json_schema: str = None,
  require_approval: bool | IResolvable = None,
  tags: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key">key</a></code> | <code>str</code> | Stable flag key used by applications. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name">name</a></code> | <code>str</code> | Display name of the flag. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType">value_type</a></code> | <code>str</code> | Variant value type. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants">variants</a></code> | <code>cdktn.IResolvable \| typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]</code> | Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes). |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey">default_variant_key</a></code> | <code>str</code> | Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description">description</a></code> | <code>str</code> | Description of the flag. Removing this attribute clears it. Defaults to `""`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel">distribution_channel</a></code> | <code>str</code> | SDK availability. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema">json_schema</a></code> | <code>str</code> | JSON schema for JSON-type variant values. Removing this attribute clears the schema. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval">require_approval</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether UI changes to this flag require approval. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags">tags</a></code> | <code>typing.List[str]</code> | Complete set of tags, including any `team:<team-handle>` tag that sets the owning team. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key"></a>

```python
key: str
```

- *Type:* str

Stable flag key used by applications.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#key | FeatureFlag#key}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Display name of the flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `value_type`<sup>Required</sup> <a name="value_type" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

Variant value type.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. Valid values are `BOOLEAN`, `INTEGER`, `NUMERIC`, `STRING`, `JSON`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value_type | FeatureFlag#value_type}

---

##### `variants`<sup>Required</sup> <a name="variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants"></a>

```python
variants: IResolvable | typing.Mapping[FeatureFlagVariants]
```

- *Type:* cdktn.IResolvable | typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]

Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes).

Boolean flags require one true and one false variant. Use the optional default_variant_key to choose the initial default variant of the environments that exist at creation. A name cannot move from one existing variant to another in the same apply (for example, swapping two names); rename through an unused name in separate applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#variants | FeatureFlag#variants}

---

##### `default_variant_key`<sup>Optional</sup> <a name="default_variant_key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey"></a>

```python
default_variant_key: str
```

- *Type:* str

Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag.

Must match a key in variants. When omitted, creation uses the API's implicit default: the true variant for BOOLEAN flags (the Datadog UI instead starts new BOOLEAN flags on false), otherwise the alphabetically first variant key. Applies only at creation: environments created later don't use it, and each environment's default is then managed in Datadog. Changing it, or adding it to a flag that already exists, fails at plan time; the flag is never replaced. Removing it from the configuration changes nothing; state keeps the value used at creation. It is not returned by Datadog, so import leaves it unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#default_variant_key | FeatureFlag#default_variant_key}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description"></a>

```python
description: str
```

- *Type:* str

Description of the flag. Removing this attribute clears it. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#description | FeatureFlag#description}

---

##### `distribution_channel`<sup>Optional</sup> <a name="distribution_channel" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel"></a>

```python
distribution_channel: str
```

- *Type:* str

SDK availability.

When omitted, creation uses the server default and updates preserve the current availability. Valid values are `ALL`, `CLIENT`, `SERVER`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#distribution_channel | FeatureFlag#distribution_channel}

---

##### `json_schema`<sup>Optional</sup> <a name="json_schema" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema"></a>

```python
json_schema: str
```

- *Type:* str

JSON schema for JSON-type variant values. Removing this attribute clears the schema.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#json_schema | FeatureFlag#json_schema}

---

##### `require_approval`<sup>Optional</sup> <a name="require_approval" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval"></a>

```python
require_approval: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether UI changes to this flag require approval.

When omitted, creation uses the server default and updates preserve the current setting. Terraform applies synchronously using the caller's approval override permission, even when this setting is true. Disabling approval requires approval override permission.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#require_approval | FeatureFlag#require_approval}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags"></a>

```python
tags: typing.List[str]
```

- *Type:* typing.List[str]

Complete set of tags, including any `team:<team-handle>` tag that sets the owning team.

Removing this attribute clears all tags, including the owning team.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#tags | FeatureFlag#tags}

---

### FeatureFlagVariants <a name="FeatureFlagVariants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.Initializer"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlagVariants(
  name: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name">name</a></code> | <code>str</code> | Unique, nonempty display name within the flag, at most 200 UTF-8 bytes. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value">value</a></code> | <code>str</code> | JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name"></a>

```python
name: str
```

- *Type:* str

Unique, nonempty display name within the flag, at most 200 UTF-8 bytes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value"></a>

```python
value: str
```

- *Type:* str

JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value | FeatureFlag#value}

---

## Classes <a name="Classes" id="Classes"></a>

### FeatureFlagVariantsMap <a name="FeatureFlagVariantsMap" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlagVariantsMap(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get">get</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get"></a>

```python
def get(
  key: str
) -> FeatureFlagVariantsOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get.parameter.key"></a>

- *Type:* str

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue"></a>

```python
internal_value: IResolvable | typing.Mapping[FeatureFlagVariants]
```

- *Type:* cdktn.IResolvable | typing.Mapping[<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>]

---


### FeatureFlagVariantsOutputReference <a name="FeatureFlagVariantsOutputReference" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import feature_flag

featureFlag.FeatureFlagVariantsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_key: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey">complex_object_key</a></code> | <code>str</code> | the key of this item in the map. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_key`<sup>Required</sup> <a name="complex_object_key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* str

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | FeatureFlagVariants
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>

---



