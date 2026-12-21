# `integrationAnthropicUsageAndCostsAccount` Submodule <a name="`integrationAnthropicUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAnthropicUsageAndCostsAccount <a name="IntegrationAnthropicUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationAnthropicUsageAndCostsAccountAuthentication,
  name: str,
  dataflows: IntegrationAnthropicUsageAndCostsAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

Authentication configured on the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication"></a>

```python
def put_authentication(
  anthropic_usage_and_costs_integration_account_bearer_token_auth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `anthropic_usage_and_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="anthropic_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication.parameter.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows"></a>

```python
def put_dataflows(
  anthropic_cloud_cost_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics = None
) -> None
```

###### `anthropic_cloud_cost_metrics`<sup>Optional</sup> <a name="anthropic_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows.parameter.anthropicCloudCostMetrics"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationAnthropicUsageAndCostsAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationAnthropicUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAnthropicUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication"></a>

```python
authentication: IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows"></a>

```python
dataflows: IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthentication <a name="IntegrationAnthropicUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication(
  anthropic_usage_and_costs_integration_account_bearer_token_auth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">anthropic_usage_and_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `anthropic_usage_and_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="anthropic_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
anthropic_usage_and_costs_integration_account_bearer_token_auth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}

---

### IntegrationAnthropicUsageAndCostsAccountConfig <a name="IntegrationAnthropicUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationAnthropicUsageAndCostsAccountAuthentication,
  name: str,
  dataflows: IntegrationAnthropicUsageAndCostsAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication"></a>

```python
authentication: IntegrationAnthropicUsageAndCostsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

Authentication configured on the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationAnthropicUsageAndCostsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}

---

### IntegrationAnthropicUsageAndCostsAccountDataflows <a name="IntegrationAnthropicUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows(
  anthropic_cloud_cost_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics">anthropic_cloud_cost_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data. |

---

##### `anthropic_cloud_cost_metrics`<sup>Optional</sup> <a name="anthropic_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics"></a>

```python
anthropic_cloud_cost_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus()
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics()
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus()
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics()
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus()
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">put_anthropic_usage_and_costs_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">reset_anthropic_usage_and_costs_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_anthropic_usage_and_costs_integration_account_bearer_token_auth` <a name="put_anthropic_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
def put_anthropic_usage_and_costs_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}

---

##### `reset_anthropic_usage_and_costs_integration_account_bearer_token_auth` <a name="reset_anthropic_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
def reset_anthropic_usage_and_costs_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">anthropic_usage_and_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput">anthropic_usage_and_costs_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `anthropic_usage_and_costs_integration_account_bearer_token_auth`<sup>Required</sup> <a name="anthropic_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
anthropic_usage_and_costs_integration_account_bearer_token_auth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `anthropic_usage_and_costs_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="anthropic_usage_and_costs_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```python
anthropic_usage_and_costs_integration_account_bearer_token_auth_input: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status"></a>

```python
status: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status"></a>

```python
status: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status"></a>

```python
status: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_anthropic_usage_and_costs_account

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics">put_anthropic_cloud_cost_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics">reset_anthropic_cloud_cost_metrics</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_anthropic_cloud_cost_metrics` <a name="put_anthropic_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics"></a>

```python
def put_anthropic_cloud_cost_metrics(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}

---

##### `reset_anthropic_cloud_cost_metrics` <a name="reset_anthropic_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics"></a>

```python
def reset_anthropic_cloud_cost_metrics() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics">anthropic_cloud_cost_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics">anthropic_usage_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics">claude_daily_usage_dora_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput">anthropic_cloud_cost_metrics_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `anthropic_cloud_cost_metrics`<sup>Required</sup> <a name="anthropic_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics"></a>

```python
anthropic_cloud_cost_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a>

---

##### `anthropic_usage_metrics`<sup>Required</sup> <a name="anthropic_usage_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics"></a>

```python
anthropic_usage_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a>

---

##### `claude_daily_usage_dora_metrics`<sup>Required</sup> <a name="claude_daily_usage_dora_metrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics"></a>

```python
claude_daily_usage_dora_metrics: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a>

---

##### `anthropic_cloud_cost_metrics_input`<sup>Optional</sup> <a name="anthropic_cloud_cost_metrics_input" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput"></a>

```python
anthropic_cloud_cost_metrics_input: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---



