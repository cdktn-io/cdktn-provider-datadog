# `aiGatewayModelGroup` Submodule <a name="`aiGatewayModelGroup` Submodule" id="@cdktn/provider-datadog.aiGatewayModelGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayModelGroup <a name="AiGatewayModelGroup" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group | datadog_ai_gateway_model_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroup(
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
  allow_fast_mode: bool | IResolvable = None,
  expires_at: str = None,
  max_reasoning_level: str = None,
  model_ids: typing.List[typing.Union[int, float]] = None,
  provider_ids: typing.List[typing.Union[int, float]] = None,
  routing_rule_slugs: typing.List[str] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.name">name</a></code> | <code>str</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.allowFastMode">allow_fast_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.expiresAt">expires_at</a></code> | <code>str</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.maxReasoningLevel">max_reasoning_level</a></code> | <code>str</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.modelIds">model_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.providerIds">provider_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.routingRuleSlugs">routing_rule_slugs</a></code> | <code>typing.List[str]</code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.name"></a>

- *Type:* str

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `allow_fast_mode`<sup>Optional</sup> <a name="allow_fast_mode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.allowFastMode"></a>

- *Type:* bool | cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `expires_at`<sup>Optional</sup> <a name="expires_at" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.expiresAt"></a>

- *Type:* str

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `max_reasoning_level`<sup>Optional</sup> <a name="max_reasoning_level" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.maxReasoningLevel"></a>

- *Type:* str

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `model_ids`<sup>Optional</sup> <a name="model_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.modelIds"></a>

- *Type:* typing.List[typing.Union[int, float]]

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `provider_ids`<sup>Optional</sup> <a name="provider_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.providerIds"></a>

- *Type:* typing.List[typing.Union[int, float]]

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `routing_rule_slugs`<sup>Optional</sup> <a name="routing_rule_slugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.routingRuleSlugs"></a>

- *Type:* typing.List[str]

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode">reset_allow_fast_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt">reset_expires_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel">reset_max_reasoning_level</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds">reset_model_ids</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds">reset_provider_ids</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs">reset_routing_rule_slugs</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_allow_fast_mode` <a name="reset_allow_fast_mode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode"></a>

```python
def reset_allow_fast_mode() -> None
```

##### `reset_expires_at` <a name="reset_expires_at" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt"></a>

```python
def reset_expires_at() -> None
```

##### `reset_max_reasoning_level` <a name="reset_max_reasoning_level" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel"></a>

```python
def reset_max_reasoning_level() -> None
```

##### `reset_model_ids` <a name="reset_model_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds"></a>

```python
def reset_model_ids() -> None
```

##### `reset_provider_ids` <a name="reset_provider_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds"></a>

```python
def reset_provider_ids() -> None
```

##### `reset_routing_rule_slugs` <a name="reset_routing_rule_slugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs"></a>

```python
def reset_routing_rule_slugs() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroup.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroup.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroup.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroup.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayModelGroup to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayModelGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayModelGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired">expired</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput">allow_fast_mode_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput">expires_at_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput">max_reasoning_level_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput">model_ids_input</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput">provider_ids_input</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput">routing_rule_slugs_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode">allow_fast_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt">expires_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel">max_reasoning_level</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds">model_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds">provider_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs">routing_rule_slugs</a></code> | <code>typing.List[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `expired`<sup>Required</sup> <a name="expired" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired"></a>

```python
expired: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `allow_fast_mode_input`<sup>Optional</sup> <a name="allow_fast_mode_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput"></a>

```python
allow_fast_mode_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `expires_at_input`<sup>Optional</sup> <a name="expires_at_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput"></a>

```python
expires_at_input: str
```

- *Type:* str

---

##### `max_reasoning_level_input`<sup>Optional</sup> <a name="max_reasoning_level_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput"></a>

```python
max_reasoning_level_input: str
```

- *Type:* str

---

##### `model_ids_input`<sup>Optional</sup> <a name="model_ids_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput"></a>

```python
model_ids_input: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `provider_ids_input`<sup>Optional</sup> <a name="provider_ids_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput"></a>

```python
provider_ids_input: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `routing_rule_slugs_input`<sup>Optional</sup> <a name="routing_rule_slugs_input" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput"></a>

```python
routing_rule_slugs_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `allow_fast_mode`<sup>Required</sup> <a name="allow_fast_mode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode"></a>

```python
allow_fast_mode: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `expires_at`<sup>Required</sup> <a name="expires_at" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt"></a>

```python
expires_at: str
```

- *Type:* str

---

##### `max_reasoning_level`<sup>Required</sup> <a name="max_reasoning_level" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel"></a>

```python
max_reasoning_level: str
```

- *Type:* str

---

##### `model_ids`<sup>Required</sup> <a name="model_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds"></a>

```python
model_ids: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `provider_ids`<sup>Required</sup> <a name="provider_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds"></a>

```python
provider_ids: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `routing_rule_slugs`<sup>Required</sup> <a name="routing_rule_slugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs"></a>

```python
routing_rule_slugs: typing.List[str]
```

- *Type:* typing.List[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayModelGroupConfig <a name="AiGatewayModelGroupConfig" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_model_group

aiGatewayModelGroup.AiGatewayModelGroupConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  allow_fast_mode: bool | IResolvable = None,
  expires_at: str = None,
  max_reasoning_level: str = None,
  model_ids: typing.List[typing.Union[int, float]] = None,
  provider_ids: typing.List[typing.Union[int, float]] = None,
  routing_rule_slugs: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name">name</a></code> | <code>str</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode">allow_fast_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt">expires_at</a></code> | <code>str</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel">max_reasoning_level</a></code> | <code>str</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds">model_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds">provider_ids</a></code> | <code>typing.List[typing.Union[int, float]]</code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs">routing_rule_slugs</a></code> | <code>typing.List[str]</code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `allow_fast_mode`<sup>Optional</sup> <a name="allow_fast_mode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode"></a>

```python
allow_fast_mode: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `expires_at`<sup>Optional</sup> <a name="expires_at" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt"></a>

```python
expires_at: str
```

- *Type:* str

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `max_reasoning_level`<sup>Optional</sup> <a name="max_reasoning_level" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel"></a>

```python
max_reasoning_level: str
```

- *Type:* str

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `model_ids`<sup>Optional</sup> <a name="model_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds"></a>

```python
model_ids: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `provider_ids`<sup>Optional</sup> <a name="provider_ids" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds"></a>

```python
provider_ids: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `routing_rule_slugs`<sup>Optional</sup> <a name="routing_rule_slugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs"></a>

```python
routing_rule_slugs: typing.List[str]
```

- *Type:* typing.List[str]

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---



