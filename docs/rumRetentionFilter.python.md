# `rumRetentionFilter` Submodule <a name="`rumRetentionFilter` Submodule" id="@cdktn/provider-datadog.rumRetentionFilter"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### RumRetentionFilter <a name="RumRetentionFilter" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter | datadog_rum_retention_filter}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilter(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  application_id: str,
  event_type: str,
  name: str,
  sample_rate: typing.Union[int, float],
  cross_product_sampling: RumRetentionFilterCrossProductSampling = None,
  enabled: bool | IResolvable = None,
  query: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.applicationId">application_id</a></code> | <code>str</code> | RUM application ID. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.eventType">event_type</a></code> | <code>str</code> | The type of RUM events to filter on. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of a RUM retention filter. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.sampleRate">sample_rate</a></code> | <code>typing.Union[int, float]</code> | The sample rate for a RUM retention filter, between 0.1 and 100. Supports one decimal place (for example, 50.5). |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.crossProductSampling">cross_product_sampling</a></code> | <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a></code> | Cross-product sampling settings for the retention filter. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the retention filter is to be enabled. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.query">query</a></code> | <code>str</code> | The Query string for a RUM retention filter. Defaults to `""`. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `application_id`<sup>Required</sup> <a name="application_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.applicationId"></a>

- *Type:* str

RUM application ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#application_id | RumRetentionFilter#application_id}

---

##### `event_type`<sup>Required</sup> <a name="event_type" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.eventType"></a>

- *Type:* str

The type of RUM events to filter on.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#event_type | RumRetentionFilter#event_type}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.name"></a>

- *Type:* str

The name of a RUM retention filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#name | RumRetentionFilter#name}

---

##### `sample_rate`<sup>Required</sup> <a name="sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.sampleRate"></a>

- *Type:* typing.Union[int, float]

The sample rate for a RUM retention filter, between 0.1 and 100. Supports one decimal place (for example, 50.5).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#sample_rate | RumRetentionFilter#sample_rate}

---

##### `cross_product_sampling`<sup>Optional</sup> <a name="cross_product_sampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.crossProductSampling"></a>

- *Type:* <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a>

Cross-product sampling settings for the retention filter.

Omitting the block, or leaving one of its fields unset, keeps the live value. A new retention filter starts with `trace_enabled = false` and `trace_sample_rate = 100`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#cross_product_sampling | RumRetentionFilter#cross_product_sampling}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the retention filter is to be enabled. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#enabled | RumRetentionFilter#enabled}

---

##### `query`<sup>Optional</sup> <a name="query" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.Initializer.parameter.query"></a>

- *Type:* str

The Query string for a RUM retention filter. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#query | RumRetentionFilter#query}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.putCrossProductSampling">put_cross_product_sampling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetCrossProductSampling">reset_cross_product_sampling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetQuery">reset_query</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_cross_product_sampling` <a name="put_cross_product_sampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.putCrossProductSampling"></a>

```python
def put_cross_product_sampling(
  trace_enabled: bool | IResolvable = None,
  trace_sample_rate: typing.Union[int, float] = None
) -> None
```

###### `trace_enabled`<sup>Optional</sup> <a name="trace_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.putCrossProductSampling.parameter.traceEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the cross-product retention filter for APM traces is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_enabled | RumRetentionFilter#trace_enabled}

---

###### `trace_sample_rate`<sup>Optional</sup> <a name="trace_sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.putCrossProductSampling.parameter.traceSampleRate"></a>

- *Type:* typing.Union[int, float]

The percentage of retained sessions with ingested traces whose traces are indexed.

Supports up to two decimal places. Value must be between 0.000000 and 100.000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_sample_rate | RumRetentionFilter#trace_sample_rate}

---

##### `reset_cross_product_sampling` <a name="reset_cross_product_sampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetCrossProductSampling"></a>

```python
def reset_cross_product_sampling() -> None
```

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_query` <a name="reset_query" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.resetQuery"></a>

```python
def reset_query() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a RumRetentionFilter resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isConstruct"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilter.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformElement"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilter.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformResource"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilter.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilter.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a RumRetentionFilter resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the RumRetentionFilter to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing RumRetentionFilter that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the RumRetentionFilter to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.crossProductSampling">cross_product_sampling</a></code> | <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference">RumRetentionFilterCrossProductSamplingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.applicationIdInput">application_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.crossProductSamplingInput">cross_product_sampling_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.eventTypeInput">event_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.queryInput">query_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.sampleRateInput">sample_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.applicationId">application_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.eventType">event_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.sampleRate">sample_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `cross_product_sampling`<sup>Required</sup> <a name="cross_product_sampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.crossProductSampling"></a>

```python
cross_product_sampling: RumRetentionFilterCrossProductSamplingOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference">RumRetentionFilterCrossProductSamplingOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `application_id_input`<sup>Optional</sup> <a name="application_id_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.applicationIdInput"></a>

```python
application_id_input: str
```

- *Type:* str

---

##### `cross_product_sampling_input`<sup>Optional</sup> <a name="cross_product_sampling_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.crossProductSamplingInput"></a>

```python
cross_product_sampling_input: IResolvable | RumRetentionFilterCrossProductSampling
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `event_type_input`<sup>Optional</sup> <a name="event_type_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.eventTypeInput"></a>

```python
event_type_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `query_input`<sup>Optional</sup> <a name="query_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.queryInput"></a>

```python
query_input: str
```

- *Type:* str

---

##### `sample_rate_input`<sup>Optional</sup> <a name="sample_rate_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.sampleRateInput"></a>

```python
sample_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `application_id`<sup>Required</sup> <a name="application_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.applicationId"></a>

```python
application_id: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `event_type`<sup>Required</sup> <a name="event_type" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.eventType"></a>

```python
event_type: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `sample_rate`<sup>Required</sup> <a name="sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.sampleRate"></a>

```python
sample_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilter.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### RumRetentionFilterConfig <a name="RumRetentionFilterConfig" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.Initializer"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilterConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  application_id: str,
  event_type: str,
  name: str,
  sample_rate: typing.Union[int, float],
  cross_product_sampling: RumRetentionFilterCrossProductSampling = None,
  enabled: bool | IResolvable = None,
  query: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.applicationId">application_id</a></code> | <code>str</code> | RUM application ID. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.eventType">event_type</a></code> | <code>str</code> | The type of RUM events to filter on. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.name">name</a></code> | <code>str</code> | The name of a RUM retention filter. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.sampleRate">sample_rate</a></code> | <code>typing.Union[int, float]</code> | The sample rate for a RUM retention filter, between 0.1 and 100. Supports one decimal place (for example, 50.5). |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.crossProductSampling">cross_product_sampling</a></code> | <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a></code> | Cross-product sampling settings for the retention filter. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the retention filter is to be enabled. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.query">query</a></code> | <code>str</code> | The Query string for a RUM retention filter. Defaults to `""`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `application_id`<sup>Required</sup> <a name="application_id" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.applicationId"></a>

```python
application_id: str
```

- *Type:* str

RUM application ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#application_id | RumRetentionFilter#application_id}

---

##### `event_type`<sup>Required</sup> <a name="event_type" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.eventType"></a>

```python
event_type: str
```

- *Type:* str

The type of RUM events to filter on.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#event_type | RumRetentionFilter#event_type}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of a RUM retention filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#name | RumRetentionFilter#name}

---

##### `sample_rate`<sup>Required</sup> <a name="sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.sampleRate"></a>

```python
sample_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The sample rate for a RUM retention filter, between 0.1 and 100. Supports one decimal place (for example, 50.5).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#sample_rate | RumRetentionFilter#sample_rate}

---

##### `cross_product_sampling`<sup>Optional</sup> <a name="cross_product_sampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.crossProductSampling"></a>

```python
cross_product_sampling: RumRetentionFilterCrossProductSampling
```

- *Type:* <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a>

Cross-product sampling settings for the retention filter.

Omitting the block, or leaving one of its fields unset, keeps the live value. A new retention filter starts with `trace_enabled = false` and `trace_sample_rate = 100`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#cross_product_sampling | RumRetentionFilter#cross_product_sampling}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the retention filter is to be enabled. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#enabled | RumRetentionFilter#enabled}

---

##### `query`<sup>Optional</sup> <a name="query" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterConfig.property.query"></a>

```python
query: str
```

- *Type:* str

The Query string for a RUM retention filter. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#query | RumRetentionFilter#query}

---

### RumRetentionFilterCrossProductSampling <a name="RumRetentionFilterCrossProductSampling" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling.Initializer"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilterCrossProductSampling(
  trace_enabled: bool | IResolvable = None,
  trace_sample_rate: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling.property.traceEnabled">trace_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the cross-product retention filter for APM traces is enabled. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling.property.traceSampleRate">trace_sample_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of retained sessions with ingested traces whose traces are indexed. |

---

##### `trace_enabled`<sup>Optional</sup> <a name="trace_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling.property.traceEnabled"></a>

```python
trace_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the cross-product retention filter for APM traces is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_enabled | RumRetentionFilter#trace_enabled}

---

##### `trace_sample_rate`<sup>Optional</sup> <a name="trace_sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling.property.traceSampleRate"></a>

```python
trace_sample_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of retained sessions with ingested traces whose traces are indexed.

Supports up to two decimal places. Value must be between 0.000000 and 100.000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/rum_retention_filter#trace_sample_rate | RumRetentionFilter#trace_sample_rate}

---

## Classes <a name="Classes" id="Classes"></a>

### RumRetentionFilterCrossProductSamplingOutputReference <a name="RumRetentionFilterCrossProductSamplingOutputReference" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import rum_retention_filter

rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resetTraceEnabled">reset_trace_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resetTraceSampleRate">reset_trace_sample_rate</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_trace_enabled` <a name="reset_trace_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resetTraceEnabled"></a>

```python
def reset_trace_enabled() -> None
```

##### `reset_trace_sample_rate` <a name="reset_trace_sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.resetTraceSampleRate"></a>

```python
def reset_trace_sample_rate() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.sessionReplayEnabled">session_replay_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.sessionReplaySampleRate">session_replay_sample_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceEnabledInput">trace_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceSampleRateInput">trace_sample_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceEnabled">trace_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceSampleRate">trace_sample_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `session_replay_enabled`<sup>Required</sup> <a name="session_replay_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.sessionReplayEnabled"></a>

```python
session_replay_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `session_replay_sample_rate`<sup>Required</sup> <a name="session_replay_sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.sessionReplaySampleRate"></a>

```python
session_replay_sample_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `trace_enabled_input`<sup>Optional</sup> <a name="trace_enabled_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceEnabledInput"></a>

```python
trace_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `trace_sample_rate_input`<sup>Optional</sup> <a name="trace_sample_rate_input" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceSampleRateInput"></a>

```python
trace_sample_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `trace_enabled`<sup>Required</sup> <a name="trace_enabled" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceEnabled"></a>

```python
trace_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `trace_sample_rate`<sup>Required</sup> <a name="trace_sample_rate" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.traceSampleRate"></a>

```python
trace_sample_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSamplingOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | RumRetentionFilterCrossProductSampling
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.rumRetentionFilter.RumRetentionFilterCrossProductSampling">RumRetentionFilterCrossProductSampling</a>

---



