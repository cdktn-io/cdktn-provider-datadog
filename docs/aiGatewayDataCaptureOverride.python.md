# `aiGatewayDataCaptureOverride` Submodule <a name="`aiGatewayDataCaptureOverride` Submodule" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayDataCaptureOverride <a name="AiGatewayDataCaptureOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override | datadog_ai_gateway_data_capture_override}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  mode: str,
  name: str,
  confirm_full_capture: bool | IResolvable = None,
  metadata_capture: typing.List[str] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.mode">mode</a></code> | <code>str</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.name">name</a></code> | <code>str</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.confirmFullCapture">confirm_full_capture</a></code> | <code>bool \| cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.mode"></a>

- *Type:* str

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.name"></a>

- *Type:* str

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `confirm_full_capture`<sup>Optional</sup> <a name="confirm_full_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.confirmFullCapture"></a>

- *Type:* bool | cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `metadata_capture`<sup>Optional</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.metadataCapture"></a>

- *Type:* typing.List[str]

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.tags"></a>

- *Type:* typing.Mapping[str]

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.teamId"></a>

- *Type:* str

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.userId"></a>

- *Type:* str

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture">reset_confirm_full_capture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture">reset_metadata_capture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId">reset_team_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId">reset_user_id</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_confirm_full_capture` <a name="reset_confirm_full_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture"></a>

```python
def reset_confirm_full_capture() -> None
```

##### `reset_metadata_capture` <a name="reset_metadata_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture"></a>

```python
def reset_metadata_capture() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_team_id` <a name="reset_team_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId"></a>

```python
def reset_team_id() -> None
```

##### `reset_user_id` <a name="reset_user_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId"></a>

```python
def reset_user_id() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayDataCaptureOverride to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayDataCaptureOverride that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision">revision</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput">confirm_full_capture_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput">metadata_capture_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput">tags_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput">team_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput">user_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture">confirm_full_capture</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId">team_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId">user_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `revision`<sup>Required</sup> <a name="revision" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision"></a>

```python
revision: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `confirm_full_capture_input`<sup>Optional</sup> <a name="confirm_full_capture_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput"></a>

```python
confirm_full_capture_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `metadata_capture_input`<sup>Optional</sup> <a name="metadata_capture_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput"></a>

```python
metadata_capture_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput"></a>

```python
tags_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id_input`<sup>Optional</sup> <a name="team_id_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput"></a>

```python
team_id_input: str
```

- *Type:* str

---

##### `user_id_input`<sup>Optional</sup> <a name="user_id_input" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput"></a>

```python
user_id_input: str
```

- *Type:* str

---

##### `confirm_full_capture`<sup>Required</sup> <a name="confirm_full_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture"></a>

```python
confirm_full_capture: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `metadata_capture`<sup>Required</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture"></a>

```python
metadata_capture: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id`<sup>Required</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

---

##### `user_id`<sup>Required</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId"></a>

```python
user_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayDataCaptureOverrideConfig <a name="AiGatewayDataCaptureOverrideConfig" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_data_capture_override

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  mode: str,
  name: str,
  confirm_full_capture: bool | IResolvable = None,
  metadata_capture: typing.List[str] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode">mode</a></code> | <code>str</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name">name</a></code> | <code>str</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture">confirm_full_capture</a></code> | <code>bool \| cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture">metadata_capture</a></code> | <code>typing.List[str]</code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode"></a>

```python
mode: str
```

- *Type:* str

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `confirm_full_capture`<sup>Optional</sup> <a name="confirm_full_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture"></a>

```python
confirm_full_capture: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `metadata_capture`<sup>Optional</sup> <a name="metadata_capture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture"></a>

```python
metadata_capture: typing.List[str]
```

- *Type:* typing.List[str]

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId"></a>

```python
user_id: str
```

- *Type:* str

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---



