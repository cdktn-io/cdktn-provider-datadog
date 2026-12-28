# `aiGatewayRateLimit` Submodule <a name="`aiGatewayRateLimit` Submodule" id="@cdktn/provider-datadog.aiGatewayRateLimit"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRateLimit <a name="AiGatewayRateLimit" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit | datadog_ai_gateway_rate_limit}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimit(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  enabled: bool | IResolvable = None,
  input_tokens_per_minute: typing.Union[int, float] = None,
  mode: str = None,
  output_tokens_per_minute: typing.Union[int, float] = None,
  requests_per_minute: typing.Union[int, float] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.name">name</a></code> | <code>str</code> | Name of the rate limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the rate limit is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.inputTokensPerMinute">input_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum input tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.mode">mode</a></code> | <code>str</code> | Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.outputTokensPerMinute">output_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum output tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.requestsPerMinute">requests_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum requests per rolling minute. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. When set, only requests attributed to this user count toward the limit. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.name"></a>

- *Type:* str

Name of the rate limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name | AiGatewayRateLimit#name}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the rate limit is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled | AiGatewayRateLimit#enabled}

---

##### `input_tokens_per_minute`<sup>Optional</sup> <a name="input_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.inputTokensPerMinute"></a>

- *Type:* typing.Union[int, float]

Maximum input tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute | AiGatewayRateLimit#input_tokens_per_minute}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.mode"></a>

- *Type:* str

Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`).

Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode | AiGatewayRateLimit#mode}

---

##### `output_tokens_per_minute`<sup>Optional</sup> <a name="output_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.outputTokensPerMinute"></a>

- *Type:* typing.Union[int, float]

Maximum output tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute | AiGatewayRateLimit#output_tokens_per_minute}

---

##### `requests_per_minute`<sup>Optional</sup> <a name="requests_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.requestsPerMinute"></a>

- *Type:* typing.Union[int, float]

Maximum requests per rolling minute.

At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute | AiGatewayRateLimit#requests_per_minute}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.tags"></a>

- *Type:* typing.Mapping[str]

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the limit when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags | AiGatewayRateLimit#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.teamId"></a>

- *Type:* str

UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id | AiGatewayRateLimit#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.userId"></a>

- *Type:* str

UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id | AiGatewayRateLimit#user_id}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute">reset_input_tokens_per_minute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode">reset_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute">reset_output_tokens_per_minute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute">reset_requests_per_minute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId">reset_team_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId">reset_user_id</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_input_tokens_per_minute` <a name="reset_input_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute"></a>

```python
def reset_input_tokens_per_minute() -> None
```

##### `reset_mode` <a name="reset_mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode"></a>

```python
def reset_mode() -> None
```

##### `reset_output_tokens_per_minute` <a name="reset_output_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute"></a>

```python
def reset_output_tokens_per_minute() -> None
```

##### `reset_requests_per_minute` <a name="reset_requests_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute"></a>

```python
def reset_requests_per_minute() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_team_id` <a name="reset_team_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId"></a>

```python
def reset_team_id() -> None
```

##### `reset_user_id` <a name="reset_user_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId"></a>

```python
def reset_user_id() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimit.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimit.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimit.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimit.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayRateLimit to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayRateLimit that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRateLimit to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput">input_tokens_per_minute_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput">output_tokens_per_minute_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput">requests_per_minute_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput">tags_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput">team_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput">user_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute">input_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute">output_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute">requests_per_minute</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId">team_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId">user_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `input_tokens_per_minute_input`<sup>Optional</sup> <a name="input_tokens_per_minute_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput"></a>

```python
input_tokens_per_minute_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `output_tokens_per_minute_input`<sup>Optional</sup> <a name="output_tokens_per_minute_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput"></a>

```python
output_tokens_per_minute_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `requests_per_minute_input`<sup>Optional</sup> <a name="requests_per_minute_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput"></a>

```python
requests_per_minute_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput"></a>

```python
tags_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id_input`<sup>Optional</sup> <a name="team_id_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput"></a>

```python
team_id_input: str
```

- *Type:* str

---

##### `user_id_input`<sup>Optional</sup> <a name="user_id_input" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput"></a>

```python
user_id_input: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `input_tokens_per_minute`<sup>Required</sup> <a name="input_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute"></a>

```python
input_tokens_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `output_tokens_per_minute`<sup>Required</sup> <a name="output_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute"></a>

```python
output_tokens_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `requests_per_minute`<sup>Required</sup> <a name="requests_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute"></a>

```python
requests_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id`<sup>Required</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

---

##### `user_id`<sup>Required</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId"></a>

```python
user_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRateLimitConfig <a name="AiGatewayRateLimitConfig" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_rate_limit

aiGatewayRateLimit.AiGatewayRateLimitConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  enabled: bool | IResolvable = None,
  input_tokens_per_minute: typing.Union[int, float] = None,
  mode: str = None,
  output_tokens_per_minute: typing.Union[int, float] = None,
  requests_per_minute: typing.Union[int, float] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name">name</a></code> | <code>str</code> | Name of the rate limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the rate limit is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute">input_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum input tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode">mode</a></code> | <code>str</code> | Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute">output_tokens_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum output tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute">requests_per_minute</a></code> | <code>typing.Union[int, float]</code> | Maximum requests per rolling minute. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. When set, only requests attributed to this user count toward the limit. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the rate limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name | AiGatewayRateLimit#name}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the rate limit is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled | AiGatewayRateLimit#enabled}

---

##### `input_tokens_per_minute`<sup>Optional</sup> <a name="input_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute"></a>

```python
input_tokens_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Maximum input tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute | AiGatewayRateLimit#input_tokens_per_minute}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode"></a>

```python
mode: str
```

- *Type:* str

Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`).

Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode | AiGatewayRateLimit#mode}

---

##### `output_tokens_per_minute`<sup>Optional</sup> <a name="output_tokens_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute"></a>

```python
output_tokens_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Maximum output tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute | AiGatewayRateLimit#output_tokens_per_minute}

---

##### `requests_per_minute`<sup>Optional</sup> <a name="requests_per_minute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute"></a>

```python
requests_per_minute: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Maximum requests per rolling minute.

At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute | AiGatewayRateLimit#requests_per_minute}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the limit when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags | AiGatewayRateLimit#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id | AiGatewayRateLimit#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId"></a>

```python
user_id: str
```

- *Type:* str

UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id | AiGatewayRateLimit#user_id}

---



