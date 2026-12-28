# `aiGatewayGovernance` Submodule <a name="`aiGatewayGovernance` Submodule" id="@cdktn/provider-datadog.aiGatewayGovernance"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayGovernance <a name="AiGatewayGovernance" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance | datadog_ai_gateway_governance}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernance(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  data_capture_mode: str,
  metadata_capture: typing.List[str] = None,
  zdr_mode: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.dataCaptureMode">data_capture_mode</a></code> | <code>str</code> | Default data capture mode, used for requests that don't match a data capture override. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | Items that Metadata-only capture adds to spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.zdrMode">zdr_mode</a></code> | <code>str</code> | Whether every request must reach a provider covered by a zero data retention agreement (`required`) or not (`off`). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `data_capture_mode`<sup>Required</sup> <a name="data_capture_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.dataCaptureMode"></a>

- *Type:* str

Default data capture mode, used for requests that don't match a data capture override.

`metadata_only` records request metadata without prompt or completion content. `full_capture` also records prompt and completion content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#data_capture_mode | AiGatewayGovernance#data_capture_mode}

---

##### `metadata_capture`<sup>Optional</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.metadataCapture"></a>

- *Type:* typing.List[str]

Items that Metadata-only capture adds to spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, set this attribute to an empty set (`[]`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#metadata_capture | AiGatewayGovernance#metadata_capture}

---

##### `zdr_mode`<sup>Optional</sup> <a name="zdr_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.Initializer.parameter.zdrMode"></a>

- *Type:* str

Whether every request must reach a provider covered by a zero data retention agreement (`required`) or not (`off`).

When unset, Terraform leaves the current requirement unchanged. Valid values are `off`, `required`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#zdr_mode | AiGatewayGovernance#zdr_mode}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetMetadataCapture">reset_metadata_capture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetZdrMode">reset_zdr_mode</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_metadata_capture` <a name="reset_metadata_capture" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetMetadataCapture"></a>

```python
def reset_metadata_capture() -> None
```

##### `reset_zdr_mode` <a name="reset_zdr_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.resetZdrMode"></a>

```python
def reset_zdr_mode() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayGovernance resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernance.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernance.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernance.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernance.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayGovernance resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayGovernance to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayGovernance that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayGovernance to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dataCaptureModeInput">data_capture_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.metadataCaptureInput">metadata_capture_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.zdrModeInput">zdr_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dataCaptureMode">data_capture_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.zdrMode">zdr_mode</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `data_capture_mode_input`<sup>Optional</sup> <a name="data_capture_mode_input" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dataCaptureModeInput"></a>

```python
data_capture_mode_input: str
```

- *Type:* str

---

##### `metadata_capture_input`<sup>Optional</sup> <a name="metadata_capture_input" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.metadataCaptureInput"></a>

```python
metadata_capture_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `zdr_mode_input`<sup>Optional</sup> <a name="zdr_mode_input" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.zdrModeInput"></a>

```python
zdr_mode_input: str
```

- *Type:* str

---

##### `data_capture_mode`<sup>Required</sup> <a name="data_capture_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.dataCaptureMode"></a>

```python
data_capture_mode: str
```

- *Type:* str

---

##### `metadata_capture`<sup>Required</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.metadataCapture"></a>

```python
metadata_capture: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `zdr_mode`<sup>Required</sup> <a name="zdr_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.zdrMode"></a>

```python
zdr_mode: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernance.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayGovernanceConfig <a name="AiGatewayGovernanceConfig" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_governance

aiGatewayGovernance.AiGatewayGovernanceConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  data_capture_mode: str,
  metadata_capture: typing.List[str] = None,
  zdr_mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.dataCaptureMode">data_capture_mode</a></code> | <code>str</code> | Default data capture mode, used for requests that don't match a data capture override. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | Items that Metadata-only capture adds to spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.zdrMode">zdr_mode</a></code> | <code>str</code> | Whether every request must reach a provider covered by a zero data retention agreement (`required`) or not (`off`). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `data_capture_mode`<sup>Required</sup> <a name="data_capture_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.dataCaptureMode"></a>

```python
data_capture_mode: str
```

- *Type:* str

Default data capture mode, used for requests that don't match a data capture override.

`metadata_only` records request metadata without prompt or completion content. `full_capture` also records prompt and completion content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#data_capture_mode | AiGatewayGovernance#data_capture_mode}

---

##### `metadata_capture`<sup>Optional</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.metadataCapture"></a>

```python
metadata_capture: typing.List[str]
```

- *Type:* typing.List[str]

Items that Metadata-only capture adds to spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, set this attribute to an empty set (`[]`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#metadata_capture | AiGatewayGovernance#metadata_capture}

---

##### `zdr_mode`<sup>Optional</sup> <a name="zdr_mode" id="@cdktn/provider-datadog.aiGatewayGovernance.AiGatewayGovernanceConfig.property.zdrMode"></a>

```python
zdr_mode: str
```

- *Type:* str

Whether every request must reach a provider covered by a zero data retention agreement (`required`) or not (`off`).

When unset, Terraform leaves the current requirement unchanged. Valid values are `off`, `required`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#zdr_mode | AiGatewayGovernance#zdr_mode}

---



