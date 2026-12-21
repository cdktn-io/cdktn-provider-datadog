# `integrationOpenaiCodexAccount` Submodule <a name="`integrationOpenaiCodexAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiCodexAccount <a name="IntegrationOpenaiCodexAccount" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account datadog_integration_openai_codex_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiCodexAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiCodexAccountSettings,
  dataflows: IntegrationOpenaiCodexAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication"></a>

```python
def put_authentication(
  open_ai_codex_integration_account_bearer_token_auth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `open_ai_codex_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_codex_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication.parameter.openAiCodexIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#open_ai_codex_integration_account_bearer_token_auth IntegrationOpenaiCodexAccount#open_ai_codex_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows"></a>

```python
def put_dataflows(
  openai_codex_dora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora = None,
  openai_codex_turn_metrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics = None
) -> None
```

###### `openai_codex_dora`<sup>Optional</sup> <a name="openai_codex_dora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows.parameter.openaiCodexDora"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_dora IntegrationOpenaiCodexAccount#openai_codex_dora}

---

###### `openai_codex_turn_metrics`<sup>Optional</sup> <a name="openai_codex_turn_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows.parameter.openaiCodexTurnMetrics"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts.

Turn cost is a provider estimate and can differ from invoiced charges. Requires the `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` scope on the key in `authentication`. Without this scope, the dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_turn_metrics IntegrationOpenaiCodexAccount#openai_codex_turn_metrics}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings"></a>

```python
def put_settings(
  codex_workspace_id: str
) -> None
```

###### `codex_workspace_id`<sup>Required</sup> <a name="codex_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings.parameter.codexWorkspaceId"></a>

- *Type:* str

ID of the Codex workspace to collect data from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#codex_workspace_id IntegrationOpenaiCodexAccount#codex_workspace_id}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationOpenaiCodexAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationOpenaiCodexAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiCodexAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication"></a>

```python
authentication: IntegrationOpenaiCodexAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiCodexAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings"></a>

```python
settings: IntegrationOpenaiCodexAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationOpenaiCodexAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationOpenaiCodexAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationOpenaiCodexAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiCodexAccountAuthentication <a name="IntegrationOpenaiCodexAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication(
  open_ai_codex_integration_account_bearer_token_auth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth">open_ai_codex_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `open_ai_codex_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_codex_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_codex_integration_account_bearer_token_auth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#open_ai_codex_integration_account_bearer_token_auth IntegrationOpenaiCodexAccount#open_ai_codex_integration_account_bearer_token_auth}

---

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#auth_type IntegrationOpenaiCodexAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token IntegrationOpenaiCodexAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo IntegrationOpenaiCodexAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo_version IntegrationOpenaiCodexAccount#token_wo_version}

---

### IntegrationOpenaiCodexAccountConfig <a name="IntegrationOpenaiCodexAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiCodexAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiCodexAccountSettings,
  dataflows: IntegrationOpenaiCodexAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication"></a>

```python
authentication: IntegrationOpenaiCodexAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings"></a>

```python
settings: IntegrationOpenaiCodexAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiCodexAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

### IntegrationOpenaiCodexAccountDataflows <a name="IntegrationOpenaiCodexAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows(
  openai_codex_dora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora = None,
  openai_codex_turn_metrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora">openai_codex_dora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics">openai_codex_turn_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts. |

---

##### `openai_codex_dora`<sup>Optional</sup> <a name="openai_codex_dora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora"></a>

```python
openai_codex_dora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_dora IntegrationOpenaiCodexAccount#openai_codex_dora}

---

##### `openai_codex_turn_metrics`<sup>Optional</sup> <a name="openai_codex_turn_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics"></a>

```python
openai_codex_turn_metrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts.

Turn cost is a provider estimate and can differ from invoiced charges. Requires the `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` scope on the key in `authentication`. Without this scope, the dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_turn_metrics IntegrationOpenaiCodexAccount#openai_codex_turn_metrics}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus()
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics()
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus()
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus()
```


### IntegrationOpenaiCodexAccountSettings <a name="IntegrationOpenaiCodexAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings(
  codex_workspace_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId">codex_workspace_id</a></code> | <code>str</code> | ID of the Codex workspace to collect data from. |

---

##### `codex_workspace_id`<sup>Required</sup> <a name="codex_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId"></a>

```python
codex_workspace_id: str
```

- *Type:* str

ID of the Codex workspace to collect data from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#codex_workspace_id IntegrationOpenaiCodexAccount#codex_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiCodexAccountAuthenticationOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth">put_open_ai_codex_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth">reset_open_ai_codex_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_open_ai_codex_integration_account_bearer_token_auth` <a name="put_open_ai_codex_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```python
def put_open_ai_codex_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#auth_type IntegrationOpenaiCodexAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token IntegrationOpenaiCodexAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo IntegrationOpenaiCodexAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo_version IntegrationOpenaiCodexAccount#token_wo_version}

---

##### `reset_open_ai_codex_integration_account_bearer_token_auth` <a name="reset_open_ai_codex_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```python
def reset_open_ai_codex_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth">open_ai_codex_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput">open_ai_codex_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `open_ai_codex_integration_account_bearer_token_auth`<sup>Required</sup> <a name="open_ai_codex_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_codex_integration_account_bearer_token_auth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `open_ai_codex_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="open_ai_codex_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput"></a>

```python
open_ai_codex_integration_account_bearer_token_auth_input: IResolvable | IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status"></a>

```python
status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora">put_openai_codex_dora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics">put_openai_codex_turn_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora">reset_openai_codex_dora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics">reset_openai_codex_turn_metrics</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_openai_codex_dora` <a name="put_openai_codex_dora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora"></a>

```python
def put_openai_codex_dora(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

##### `put_openai_codex_turn_metrics` <a name="put_openai_codex_turn_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics"></a>

```python
def put_openai_codex_turn_metrics(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

##### `reset_openai_codex_dora` <a name="reset_openai_codex_dora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora"></a>

```python
def reset_openai_codex_dora() -> None
```

##### `reset_openai_codex_turn_metrics` <a name="reset_openai_codex_turn_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics"></a>

```python
def reset_openai_codex_turn_metrics() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora">openai_codex_dora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics">openai_codex_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics">openai_codex_turn_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput">openai_codex_dora_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput">openai_codex_turn_metrics_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_codex_dora`<sup>Required</sup> <a name="openai_codex_dora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora"></a>

```python
openai_codex_dora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a>

---

##### `openai_codex_metrics`<sup>Required</sup> <a name="openai_codex_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics"></a>

```python
openai_codex_metrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a>

---

##### `openai_codex_turn_metrics`<sup>Required</sup> <a name="openai_codex_turn_metrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics"></a>

```python
openai_codex_turn_metrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a>

---

##### `openai_codex_dora_input`<sup>Optional</sup> <a name="openai_codex_dora_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput"></a>

```python
openai_codex_dora_input: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `openai_codex_turn_metrics_input`<sup>Optional</sup> <a name="openai_codex_turn_metrics_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput"></a>

```python
openai_codex_turn_metrics_input: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---


### IntegrationOpenaiCodexAccountSettingsOutputReference <a name="IntegrationOpenaiCodexAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_codex_account

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput">codex_workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId">codex_workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `codex_workspace_id_input`<sup>Optional</sup> <a name="codex_workspace_id_input" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput"></a>

```python
codex_workspace_id_input: str
```

- *Type:* str

---

##### `codex_workspace_id`<sup>Required</sup> <a name="codex_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId"></a>

```python
codex_workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiCodexAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---



