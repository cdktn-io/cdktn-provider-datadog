# `integrationGithubCostsAccount` Submodule <a name="`integrationGithubCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationGithubCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationGithubCostsAccount <a name="IntegrationGithubCostsAccount" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account | datadog_integration_github_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationGithubCostsAccountAuthentication,
  name: str,
  settings: IntegrationGithubCostsAccountSettings
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | Authentication configured on the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | Settings configured on the GitHub Costs integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

Authentication configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#authentication | IntegrationGithubCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#name | IntegrationGithubCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

Settings configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#settings | IntegrationGithubCostsAccount#settings}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings">put_settings</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication"></a>

```python
def put_authentication(
  git_hub_costs_integration_account_bearer_token_auth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `git_hub_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="git_hub_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication.parameter.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#git_hub_costs_integration_account_bearer_token_auth | IntegrationGithubCostsAccount#git_hub_costs_integration_account_bearer_token_auth}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings"></a>

```python
def put_settings(
  enterprise_name: str,
  tags: str = None
) -> None
```

###### `enterprise_name`<sup>Required</sup> <a name="enterprise_name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings.parameter.enterpriseName"></a>

- *Type:* str

Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#enterprise_name | IntegrationGithubCostsAccount#enterprise_name}

---

###### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings.parameter.tags"></a>

- *Type:* str

Comma-separated list of custom tags for this GitHub Costs account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#tags | IntegrationGithubCostsAccount#tags}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationGithubCostsAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationGithubCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationGithubCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication"></a>

```python
authentication: IntegrationGithubCostsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows"></a>

```python
dataflows: IntegrationGithubCostsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings"></a>

```python
settings: IntegrationGithubCostsAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationGithubCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationGithubCostsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationGithubCostsAccountAuthentication <a name="IntegrationGithubCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication(
  git_hub_costs_integration_account_bearer_token_auth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth">git_hub_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `git_hub_costs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="git_hub_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```python
git_hub_costs_integration_account_bearer_token_auth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#git_hub_costs_integration_account_bearer_token_auth | IntegrationGithubCostsAccount#git_hub_costs_integration_account_bearer_token_auth}

---

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#auth_type | IntegrationGithubCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token | IntegrationGithubCostsAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo | IntegrationGithubCostsAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo_version | IntegrationGithubCostsAccount#token_wo_version}

---

### IntegrationGithubCostsAccountConfig <a name="IntegrationGithubCostsAccountConfig" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationGithubCostsAccountAuthentication,
  name: str,
  settings: IntegrationGithubCostsAccountSettings
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | Authentication configured on the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | Settings configured on the GitHub Costs integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication"></a>

```python
authentication: IntegrationGithubCostsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

Authentication configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#authentication | IntegrationGithubCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#name | IntegrationGithubCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings"></a>

```python
settings: IntegrationGithubCostsAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

Settings configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#settings | IntegrationGithubCostsAccount#settings}

---

### IntegrationGithubCostsAccountDataflows <a name="IntegrationGithubCostsAccountDataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows()
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics()
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus()
```


### IntegrationGithubCostsAccountSettings <a name="IntegrationGithubCostsAccountSettings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings(
  enterprise_name: str,
  tags: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName">enterprise_name</a></code> | <code>str</code> | Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags">tags</a></code> | <code>str</code> | Comma-separated list of custom tags for this GitHub Costs account. |

---

##### `enterprise_name`<sup>Required</sup> <a name="enterprise_name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName"></a>

```python
enterprise_name: str
```

- *Type:* str

Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#enterprise_name | IntegrationGithubCostsAccount#enterprise_name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags"></a>

```python
tags: str
```

- *Type:* str

Comma-separated list of custom tags for this GitHub Costs account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#tags | IntegrationGithubCostsAccount#tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationGithubCostsAccountAuthenticationOutputReference <a name="IntegrationGithubCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth">put_git_hub_costs_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth">reset_git_hub_costs_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_git_hub_costs_integration_account_bearer_token_auth` <a name="put_git_hub_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```python
def put_git_hub_costs_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#auth_type | IntegrationGithubCostsAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token | IntegrationGithubCostsAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo | IntegrationGithubCostsAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo_version | IntegrationGithubCostsAccount#token_wo_version}

---

##### `reset_git_hub_costs_integration_account_bearer_token_auth` <a name="reset_git_hub_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```python
def reset_git_hub_costs_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth">git_hub_costs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput">git_hub_costs_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_hub_costs_integration_account_bearer_token_auth`<sup>Required</sup> <a name="git_hub_costs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```python
git_hub_costs_integration_account_bearer_token_auth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `git_hub_costs_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="git_hub_costs_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput"></a>

```python
git_hub_costs_integration_account_bearer_token_auth_input: IResolvable | IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationGithubCostsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status"></a>

```python
status: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a>

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a>

---


### IntegrationGithubCostsAccountDataflowsOutputReference <a name="IntegrationGithubCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics">github_cloud_cost_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `github_cloud_cost_metrics`<sup>Required</sup> <a name="github_cloud_cost_metrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics"></a>

```python
github_cloud_cost_metrics: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationGithubCostsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a>

---


### IntegrationGithubCostsAccountSettingsOutputReference <a name="IntegrationGithubCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_github_costs_account

integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput">enterprise_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput">tags_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName">enterprise_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags">tags</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enterprise_name_input`<sup>Optional</sup> <a name="enterprise_name_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput"></a>

```python
enterprise_name_input: str
```

- *Type:* str

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput"></a>

```python
tags_input: str
```

- *Type:* str

---

##### `enterprise_name`<sup>Required</sup> <a name="enterprise_name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName"></a>

```python
enterprise_name: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags"></a>

```python
tags: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationGithubCostsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---



