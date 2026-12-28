# `aiGatewayProvider` Submodule <a name="`aiGatewayProvider` Submodule" id="@cdktn/provider-datadog.aiGatewayProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayProvider <a name="AiGatewayProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider | datadog_ai_gateway_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProvider(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  known_provider: str,
  name: str,
  slug: str,
  cost_multiplier: typing.Union[int, float] = None,
  integration_account_id: str = None,
  integration_config: AiGatewayProviderIntegrationConfig = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.knownProvider">known_provider</a></code> | <code>str</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.slug">slug</a></code> | <code>str</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.costMultiplier">cost_multiplier</a></code> | <code>typing.Union[int, float]</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationAccountId">integration_account_id</a></code> | <code>str</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationConfig">integration_config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `known_provider`<sup>Required</sup> <a name="known_provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.knownProvider"></a>

- *Type:* str

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.slug"></a>

- *Type:* str

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `cost_multiplier`<sup>Optional</sup> <a name="cost_multiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.costMultiplier"></a>

- *Type:* typing.Union[int, float]

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `integration_account_id`<sup>Optional</sup> <a name="integration_account_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationAccountId"></a>

- *Type:* str

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `integration_config`<sup>Optional</sup> <a name="integration_config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationConfig"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig">put_integration_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier">reset_cost_multiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId">reset_integration_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig">reset_integration_config</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_integration_config` <a name="put_integration_config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig"></a>

```python
def put_integration_config(
  bedrock_region: str = None,
  foundry_project: str = None,
  foundry_resource_id: str = None,
  location: str = None,
  project_id: str = None,
  supported_operations: typing.List[str] = None
) -> None
```

###### `bedrock_region`<sup>Optional</sup> <a name="bedrock_region" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.bedrockRegion"></a>

- *Type:* str

AWS region, for `bedrock` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region | AiGatewayProvider#bedrock_region}

---

###### `foundry_project`<sup>Optional</sup> <a name="foundry_project" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.foundryProject"></a>

- *Type:* str

Azure AI Foundry project name, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project | AiGatewayProvider#foundry_project}

---

###### `foundry_resource_id`<sup>Optional</sup> <a name="foundry_resource_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.foundryResourceId"></a>

- *Type:* str

ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id | AiGatewayProvider#foundry_resource_id}

---

###### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.location"></a>

- *Type:* str

GCP location, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location | AiGatewayProvider#location}

---

###### `project_id`<sup>Optional</sup> <a name="project_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.projectId"></a>

- *Type:* str

GCP project ID, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id | AiGatewayProvider#project_id}

---

###### `supported_operations`<sup>Optional</sup> <a name="supported_operations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.supportedOperations"></a>

- *Type:* typing.List[str]

Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations | AiGatewayProvider#supported_operations}

---

##### `reset_cost_multiplier` <a name="reset_cost_multiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier"></a>

```python
def reset_cost_multiplier() -> None
```

##### `reset_integration_account_id` <a name="reset_integration_account_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId"></a>

```python
def reset_integration_account_id() -> None
```

##### `reset_integration_config` <a name="reset_integration_config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig"></a>

```python
def reset_integration_config() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProvider.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProvider.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProvider.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProvider.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayProvider to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig">integration_config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput">cost_multiplier_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput">integration_account_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput">integration_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput">known_provider_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput">slug_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier">cost_multiplier</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId">integration_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider">known_provider</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug">slug</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `integration_config`<sup>Required</sup> <a name="integration_config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig"></a>

```python
integration_config: AiGatewayProviderIntegrationConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a>

---

##### `cost_multiplier_input`<sup>Optional</sup> <a name="cost_multiplier_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput"></a>

```python
cost_multiplier_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `integration_account_id_input`<sup>Optional</sup> <a name="integration_account_id_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput"></a>

```python
integration_account_id_input: str
```

- *Type:* str

---

##### `integration_config_input`<sup>Optional</sup> <a name="integration_config_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput"></a>

```python
integration_config_input: IResolvable | AiGatewayProviderIntegrationConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `known_provider_input`<sup>Optional</sup> <a name="known_provider_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput"></a>

```python
known_provider_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `slug_input`<sup>Optional</sup> <a name="slug_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput"></a>

```python
slug_input: str
```

- *Type:* str

---

##### `cost_multiplier`<sup>Required</sup> <a name="cost_multiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier"></a>

```python
cost_multiplier: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `integration_account_id`<sup>Required</sup> <a name="integration_account_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId"></a>

```python
integration_account_id: str
```

- *Type:* str

---

##### `known_provider`<sup>Required</sup> <a name="known_provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider"></a>

```python
known_provider: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug"></a>

```python
slug: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayProviderConfig <a name="AiGatewayProviderConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProviderConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  known_provider: str,
  name: str,
  slug: str,
  cost_multiplier: typing.Union[int, float] = None,
  integration_account_id: str = None,
  integration_config: AiGatewayProviderIntegrationConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider">known_provider</a></code> | <code>str</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug">slug</a></code> | <code>str</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier">cost_multiplier</a></code> | <code>typing.Union[int, float]</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId">integration_account_id</a></code> | <code>str</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig">integration_config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `known_provider`<sup>Required</sup> <a name="known_provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider"></a>

```python
known_provider: str
```

- *Type:* str

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug"></a>

```python
slug: str
```

- *Type:* str

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `cost_multiplier`<sup>Optional</sup> <a name="cost_multiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier"></a>

```python
cost_multiplier: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `integration_account_id`<sup>Optional</sup> <a name="integration_account_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId"></a>

```python
integration_account_id: str
```

- *Type:* str

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `integration_config`<sup>Optional</sup> <a name="integration_config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig"></a>

```python
integration_config: AiGatewayProviderIntegrationConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

### AiGatewayProviderIntegrationConfig <a name="AiGatewayProviderIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProviderIntegrationConfig(
  bedrock_region: str = None,
  foundry_project: str = None,
  foundry_resource_id: str = None,
  location: str = None,
  project_id: str = None,
  supported_operations: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion">bedrock_region</a></code> | <code>str</code> | AWS region, for `bedrock` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject">foundry_project</a></code> | <code>str</code> | Azure AI Foundry project name, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId">foundry_resource_id</a></code> | <code>str</code> | ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location">location</a></code> | <code>str</code> | GCP location, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId">project_id</a></code> | <code>str</code> | GCP project ID, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations">supported_operations</a></code> | <code>typing.List[str]</code> | Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`. |

---

##### `bedrock_region`<sup>Optional</sup> <a name="bedrock_region" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion"></a>

```python
bedrock_region: str
```

- *Type:* str

AWS region, for `bedrock` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region | AiGatewayProvider#bedrock_region}

---

##### `foundry_project`<sup>Optional</sup> <a name="foundry_project" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject"></a>

```python
foundry_project: str
```

- *Type:* str

Azure AI Foundry project name, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project | AiGatewayProvider#foundry_project}

---

##### `foundry_resource_id`<sup>Optional</sup> <a name="foundry_resource_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId"></a>

```python
foundry_resource_id: str
```

- *Type:* str

ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id | AiGatewayProvider#foundry_resource_id}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location"></a>

```python
location: str
```

- *Type:* str

GCP location, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location | AiGatewayProvider#location}

---

##### `project_id`<sup>Optional</sup> <a name="project_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId"></a>

```python
project_id: str
```

- *Type:* str

GCP project ID, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id | AiGatewayProvider#project_id}

---

##### `supported_operations`<sup>Optional</sup> <a name="supported_operations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations"></a>

```python
supported_operations: typing.List[str]
```

- *Type:* typing.List[str]

Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations | AiGatewayProvider#supported_operations}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayProviderIntegrationConfigOutputReference <a name="AiGatewayProviderIntegrationConfigOutputReference" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_provider

aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion">reset_bedrock_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject">reset_foundry_project</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId">reset_foundry_resource_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation">reset_location</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId">reset_project_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations">reset_supported_operations</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bedrock_region` <a name="reset_bedrock_region" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion"></a>

```python
def reset_bedrock_region() -> None
```

##### `reset_foundry_project` <a name="reset_foundry_project" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject"></a>

```python
def reset_foundry_project() -> None
```

##### `reset_foundry_resource_id` <a name="reset_foundry_resource_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId"></a>

```python
def reset_foundry_resource_id() -> None
```

##### `reset_location` <a name="reset_location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation"></a>

```python
def reset_location() -> None
```

##### `reset_project_id` <a name="reset_project_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId"></a>

```python
def reset_project_id() -> None
```

##### `reset_supported_operations` <a name="reset_supported_operations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations"></a>

```python
def reset_supported_operations() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput">bedrock_region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput">foundry_project_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput">foundry_resource_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput">location_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput">project_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput">supported_operations_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion">bedrock_region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject">foundry_project</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId">foundry_resource_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location">location</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId">project_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations">supported_operations</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bedrock_region_input`<sup>Optional</sup> <a name="bedrock_region_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput"></a>

```python
bedrock_region_input: str
```

- *Type:* str

---

##### `foundry_project_input`<sup>Optional</sup> <a name="foundry_project_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput"></a>

```python
foundry_project_input: str
```

- *Type:* str

---

##### `foundry_resource_id_input`<sup>Optional</sup> <a name="foundry_resource_id_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput"></a>

```python
foundry_resource_id_input: str
```

- *Type:* str

---

##### `location_input`<sup>Optional</sup> <a name="location_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput"></a>

```python
location_input: str
```

- *Type:* str

---

##### `project_id_input`<sup>Optional</sup> <a name="project_id_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput"></a>

```python
project_id_input: str
```

- *Type:* str

---

##### `supported_operations_input`<sup>Optional</sup> <a name="supported_operations_input" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput"></a>

```python
supported_operations_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `bedrock_region`<sup>Required</sup> <a name="bedrock_region" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion"></a>

```python
bedrock_region: str
```

- *Type:* str

---

##### `foundry_project`<sup>Required</sup> <a name="foundry_project" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject"></a>

```python
foundry_project: str
```

- *Type:* str

---

##### `foundry_resource_id`<sup>Required</sup> <a name="foundry_resource_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId"></a>

```python
foundry_resource_id: str
```

- *Type:* str

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location"></a>

```python
location: str
```

- *Type:* str

---

##### `project_id`<sup>Required</sup> <a name="project_id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId"></a>

```python
project_id: str
```

- *Type:* str

---

##### `supported_operations`<sup>Required</sup> <a name="supported_operations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations"></a>

```python
supported_operations: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AiGatewayProviderIntegrationConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---



