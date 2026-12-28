# `integrationAzureOpenaiAccount` Submodule <a name="`integrationAzureOpenaiAccount` Submodule" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAzureOpenaiAccount <a name="IntegrationAzureOpenaiAccount" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account | datadog_integration_azure_openai_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationAzureOpenaiAccountAuthentication,
  name: str,
  settings: IntegrationAzureOpenaiAccountSettings
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | Authentication configured on the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | Settings configured on the Azure OpenAI integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

Authentication configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication | IntegrationAzureOpenaiAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name | IntegrationAzureOpenaiAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

Settings configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings | IntegrationAzureOpenaiAccount#settings}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings">put_settings</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication"></a>

```python
def put_authentication(
  azure_open_ai_integration_account_bearer_token_auth: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `azure_open_ai_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="azure_open_ai_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication.parameter.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#azure_open_ai_integration_account_bearer_token_auth | IntegrationAzureOpenaiAccount#azure_open_ai_integration_account_bearer_token_auth}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings"></a>

```python
def put_settings(
  deployment_id: str,
  model_version: str,
  resource_id: str
) -> None
```

###### `deployment_id`<sup>Required</sup> <a name="deployment_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings.parameter.deploymentId"></a>

- *Type:* str

Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#deployment_id | IntegrationAzureOpenaiAccount#deployment_id}

---

###### `model_version`<sup>Required</sup> <a name="model_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings.parameter.modelVersion"></a>

- *Type:* str

Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#model_version | IntegrationAzureOpenaiAccount#model_version}

---

###### `resource_id`<sup>Required</sup> <a name="resource_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings.parameter.resourceId"></a>

- *Type:* str

Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#resource_id | IntegrationAzureOpenaiAccount#resource_id}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationAzureOpenaiAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationAzureOpenaiAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAzureOpenaiAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication"></a>

```python
authentication: IntegrationAzureOpenaiAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings"></a>

```python
settings: IntegrationAzureOpenaiAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationAzureOpenaiAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationAzureOpenaiAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAzureOpenaiAccountAuthentication <a name="IntegrationAzureOpenaiAccountAuthentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication(
  azure_open_ai_integration_account_bearer_token_auth: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth">azure_open_ai_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `azure_open_ai_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="azure_open_ai_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```python
azure_open_ai_integration_account_bearer_token_auth: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#azure_open_ai_integration_account_bearer_token_auth | IntegrationAzureOpenaiAccount#azure_open_ai_integration_account_bearer_token_auth}

---

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#auth_type | IntegrationAzureOpenaiAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token | IntegrationAzureOpenaiAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo | IntegrationAzureOpenaiAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo_version | IntegrationAzureOpenaiAccount#token_wo_version}

---

### IntegrationAzureOpenaiAccountConfig <a name="IntegrationAzureOpenaiAccountConfig" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationAzureOpenaiAccountAuthentication,
  name: str,
  settings: IntegrationAzureOpenaiAccountSettings
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | Authentication configured on the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | Settings configured on the Azure OpenAI integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication"></a>

```python
authentication: IntegrationAzureOpenaiAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

Authentication configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication | IntegrationAzureOpenaiAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name | IntegrationAzureOpenaiAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings"></a>

```python
settings: IntegrationAzureOpenaiAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

Settings configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings | IntegrationAzureOpenaiAccount#settings}

---

### IntegrationAzureOpenaiAccountSettings <a name="IntegrationAzureOpenaiAccountSettings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings(
  deployment_id: str,
  model_version: str,
  resource_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId">deployment_id</a></code> | <code>str</code> | Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion">model_version</a></code> | <code>str</code> | Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId">resource_id</a></code> | <code>str</code> | Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`. |

---

##### `deployment_id`<sup>Required</sup> <a name="deployment_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId"></a>

```python
deployment_id: str
```

- *Type:* str

Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#deployment_id | IntegrationAzureOpenaiAccount#deployment_id}

---

##### `model_version`<sup>Required</sup> <a name="model_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion"></a>

```python
model_version: str
```

- *Type:* str

Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#model_version | IntegrationAzureOpenaiAccount#model_version}

---

##### `resource_id`<sup>Required</sup> <a name="resource_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId"></a>

```python
resource_id: str
```

- *Type:* str

Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#resource_id | IntegrationAzureOpenaiAccount#resource_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAzureOpenaiAccountAuthenticationOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth">put_azure_open_ai_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth">reset_azure_open_ai_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_azure_open_ai_integration_account_bearer_token_auth` <a name="put_azure_open_ai_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```python
def put_azure_open_ai_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#auth_type | IntegrationAzureOpenaiAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token | IntegrationAzureOpenaiAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo | IntegrationAzureOpenaiAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo_version | IntegrationAzureOpenaiAccount#token_wo_version}

---

##### `reset_azure_open_ai_integration_account_bearer_token_auth` <a name="reset_azure_open_ai_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```python
def reset_azure_open_ai_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth">azure_open_ai_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput">azure_open_ai_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `azure_open_ai_integration_account_bearer_token_auth`<sup>Required</sup> <a name="azure_open_ai_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```python
azure_open_ai_integration_account_bearer_token_auth: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `azure_open_ai_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="azure_open_ai_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput"></a>

```python
azure_open_ai_integration_account_bearer_token_auth_input: IResolvable | IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAzureOpenaiAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---


### IntegrationAzureOpenaiAccountSettingsOutputReference <a name="IntegrationAzureOpenaiAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_azure_openai_account

integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput">deployment_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput">model_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput">resource_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId">deployment_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion">model_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId">resource_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `deployment_id_input`<sup>Optional</sup> <a name="deployment_id_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput"></a>

```python
deployment_id_input: str
```

- *Type:* str

---

##### `model_version_input`<sup>Optional</sup> <a name="model_version_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput"></a>

```python
model_version_input: str
```

- *Type:* str

---

##### `resource_id_input`<sup>Optional</sup> <a name="resource_id_input" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput"></a>

```python
resource_id_input: str
```

- *Type:* str

---

##### `deployment_id`<sup>Required</sup> <a name="deployment_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId"></a>

```python
deployment_id: str
```

- *Type:* str

---

##### `model_version`<sup>Required</sup> <a name="model_version" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion"></a>

```python
model_version: str
```

- *Type:* str

---

##### `resource_id`<sup>Required</sup> <a name="resource_id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId"></a>

```python
resource_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationAzureOpenaiAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---



