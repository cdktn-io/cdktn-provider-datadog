# `integrationOpenaiUsageAndCostsAccount` Submodule <a name="`integrationOpenaiUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiUsageAndCostsAccount <a name="IntegrationOpenaiUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiUsageAndCostsAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiUsageAndCostsAccountSettings,
  dataflows: IntegrationOpenaiUsageAndCostsAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication"></a>

```python
def put_authentication(
  open_ai_usage_and_costs_integration_account_bearer_token_auth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `open_ai_usage_and_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication.parameter.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows"></a>

```python
def put_dataflows(
  openai_cloud_cost_data: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData = None
) -> None
```

###### `openai_cloud_cost_data`<sup>Optional</sup> <a name="openai_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows.parameter.openaiCloudCostData"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings"></a>

```python
def put_settings(
  custom_tags: str = None
) -> None
```

###### `custom_tags`<sup>Optional</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings.parameter.customTags"></a>

- *Type:* str

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationOpenaiUsageAndCostsAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationOpenaiUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication"></a>

```python
authentication: IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings"></a>

```python
settings: IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationOpenaiUsageAndCostsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthentication <a name="IntegrationOpenaiUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication(
  open_ai_usage_and_costs_integration_account_bearer_token_auth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">open_ai_usage_and_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `open_ai_usage_and_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_usage_and_costs_integration_account_bearer_token_auth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}

---

### IntegrationOpenaiUsageAndCostsAccountConfig <a name="IntegrationOpenaiUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiUsageAndCostsAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiUsageAndCostsAccountSettings,
  dataflows: IntegrationOpenaiUsageAndCostsAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication"></a>

```python
authentication: IntegrationOpenaiUsageAndCostsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings"></a>

```python
settings: IntegrationOpenaiUsageAndCostsAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiUsageAndCostsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

### IntegrationOpenaiUsageAndCostsAccountDataflows <a name="IntegrationOpenaiUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows(
  openai_cloud_cost_data: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData">openai_cloud_cost_data</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included. |

---

##### `openai_cloud_cost_data`<sup>Optional</sup> <a name="openai_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData"></a>

```python
openai_cloud_cost_data: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus()
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics()
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus()
```


### IntegrationOpenaiUsageAndCostsAccountSettings <a name="IntegrationOpenaiUsageAndCostsAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings(
  custom_tags: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags">custom_tags</a></code> | <code>str</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `custom_tags`<sup>Optional</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags"></a>

```python
custom_tags: str
```

- *Type:* str

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">put_open_ai_usage_and_costs_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">reset_open_ai_usage_and_costs_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_open_ai_usage_and_costs_integration_account_bearer_token_auth` <a name="put_open_ai_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
def put_open_ai_usage_and_costs_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}

---

##### `reset_open_ai_usage_and_costs_integration_account_bearer_token_auth` <a name="reset_open_ai_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
def reset_open_ai_usage_and_costs_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">open_ai_usage_and_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput">open_ai_usage_and_costs_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `open_ai_usage_and_costs_integration_account_bearer_token_auth`<sup>Required</sup> <a name="open_ai_usage_and_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_usage_and_costs_integration_account_bearer_token_auth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `open_ai_usage_and_costs_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="open_ai_usage_and_costs_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```python
open_ai_usage_and_costs_integration_account_bearer_token_auth_input: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status"></a>

```python
status: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData">put_openai_cloud_cost_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData">reset_openai_cloud_cost_data</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_openai_cloud_cost_data` <a name="put_openai_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData"></a>

```python
def put_openai_cloud_cost_data(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}

---

##### `reset_openai_cloud_cost_data` <a name="reset_openai_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData"></a>

```python
def reset_openai_cloud_cost_data() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData">openai_cloud_cost_data</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics">openai_usage_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput">openai_cloud_cost_data_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_cloud_cost_data`<sup>Required</sup> <a name="openai_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData"></a>

```python
openai_cloud_cost_data: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a>

---

##### `openai_usage_metrics`<sup>Required</sup> <a name="openai_usage_metrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics"></a>

```python
openai_usage_metrics: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a>

---

##### `openai_cloud_cost_data_input`<sup>Optional</sup> <a name="openai_cloud_cost_data_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput"></a>

```python
openai_cloud_cost_data_input: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---


### IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_usage_and_costs_account

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags">reset_custom_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_custom_tags` <a name="reset_custom_tags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags"></a>

```python
def reset_custom_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput">custom_tags_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags">custom_tags</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `custom_tags_input`<sup>Optional</sup> <a name="custom_tags_input" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput"></a>

```python
custom_tags_input: str
```

- *Type:* str

---

##### `custom_tags`<sup>Required</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags"></a>

```python
custom_tags: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiUsageAndCostsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---



