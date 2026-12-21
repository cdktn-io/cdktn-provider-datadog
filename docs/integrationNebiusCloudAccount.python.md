# `integrationNebiusCloudAccount` Submodule <a name="`integrationNebiusCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationNebiusCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationNebiusCloudAccount <a name="IntegrationNebiusCloudAccount" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account datadog_integration_nebius_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationNebiusCloudAccountAuthentication,
  name: str,
  settings: IntegrationNebiusCloudAccountSettings,
  dataflows: IntegrationNebiusCloudAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | Authentication configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | Settings configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | Data Datadog collects from Nebius Cloud, keyed by dataflow id. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

Authentication configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

Settings configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

Data Datadog collects from Nebius Cloud, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication"></a>

```python
def put_authentication(
  nebius_cloud_integration_account_service_account_auth: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth = None
) -> None
```

###### `nebius_cloud_integration_account_service_account_auth`<sup>Optional</sup> <a name="nebius_cloud_integration_account_service_account_auth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication.parameter.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

The service-account key pair authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_integration_account_service_account_auth IntegrationNebiusCloudAccount#nebius_cloud_integration_account_service_account_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows"></a>

```python
def put_dataflows(
  nebius_cloud_cost_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection = None,
  nebius_cloud_logs: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs = None,
  nebius_cloud_resources: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources = None,
  nebius_cloud_service_quota_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection = None
) -> None
```

###### `nebius_cloud_cost_collection`<sup>Optional</sup> <a name="nebius_cloud_cost_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.nebiusCloudCostCollection"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_cost_collection IntegrationNebiusCloudAccount#nebius_cloud_cost_collection}

---

###### `nebius_cloud_logs`<sup>Optional</sup> <a name="nebius_cloud_logs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.nebiusCloudLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_logs IntegrationNebiusCloudAccount#nebius_cloud_logs}

---

###### `nebius_cloud_resources`<sup>Optional</sup> <a name="nebius_cloud_resources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.nebiusCloudResources"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_resources IntegrationNebiusCloudAccount#nebius_cloud_resources}

---

###### `nebius_cloud_service_quota_collection`<sup>Optional</sup> <a name="nebius_cloud_service_quota_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.nebiusCloudServiceQuotaCollection"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_service_quota_collection IntegrationNebiusCloudAccount#nebius_cloud_service_quota_collection}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings"></a>

```python
def put_settings(
  tenant_id: str,
  account_tags: typing.List[str] = None,
  metrics_config: IntegrationNebiusCloudAccountSettingsMetricsConfig = None
) -> None
```

###### `tenant_id`<sup>Required</sup> <a name="tenant_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings.parameter.tenantId"></a>

- *Type:* str

ID of the Nebius tenant being monitored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#tenant_id IntegrationNebiusCloudAccount#tenant_id}

---

###### `account_tags`<sup>Optional</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings.parameter.accountTags"></a>

- *Type:* typing.List[str]

Tags applied to all data collected from this Nebius Cloud account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#account_tags IntegrationNebiusCloudAccount#account_tags}

---

###### `metrics_config`<sup>Optional</sup> <a name="metrics_config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings.parameter.metricsConfig"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#metrics_config IntegrationNebiusCloudAccount#metrics_config}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationNebiusCloudAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationNebiusCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationNebiusCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication"></a>

```python
authentication: IntegrationNebiusCloudAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows"></a>

```python
dataflows: IntegrationNebiusCloudAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationNebiusCloudAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationNebiusCloudAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationNebiusCloudAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationNebiusCloudAccountAuthentication <a name="IntegrationNebiusCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication(
  nebius_cloud_integration_account_service_account_auth: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth">nebius_cloud_integration_account_service_account_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | The service-account key pair authentication method configured on the account. |

---

##### `nebius_cloud_integration_account_service_account_auth`<sup>Optional</sup> <a name="nebius_cloud_integration_account_service_account_auth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```python
nebius_cloud_integration_account_service_account_auth: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

The service-account key pair authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_integration_account_service_account_auth IntegrationNebiusCloudAccount#nebius_cloud_integration_account_service_account_auth}

---

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth(
  service_account_id: str,
  auth_type: str = None,
  private_key: str = None,
  private_key_wo: str = None,
  private_key_wo_version: str = None,
  public_key_id: str = None,
  static_api_key: str = None,
  static_api_key_wo: str = None,
  static_api_key_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId">service_account_id</a></code> | <code>str</code> | ID of the Nebius service account the account authenticates as. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey">private_key</a></code> | <code>str</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo">private_key_wo</a></code> | <code>str</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion">private_key_wo_version</a></code> | <code>str</code> | Version trigger for private_key_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId">public_key_id</a></code> | <code>str</code> | ID of the public key half of the authorized key pair. Omitted when unset. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey">static_api_key</a></code> | <code>str</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo">static_api_key_wo</a></code> | <code>str</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion">static_api_key_wo_version</a></code> | <code>str</code> | Version trigger for static_api_key_wo rotation. String length must be at least 1. |

---

##### `service_account_id`<sup>Required</sup> <a name="service_account_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId"></a>

```python
service_account_id: str
```

- *Type:* str

ID of the Nebius service account the account authenticates as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#service_account_id IntegrationNebiusCloudAccount#service_account_id}

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#auth_type IntegrationNebiusCloudAccount#auth_type}

---

##### `private_key`<sup>Optional</sup> <a name="private_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey"></a>

```python
private_key: str
```

- *Type:* str

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `private_key_wo`. Prefer `private_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key IntegrationNebiusCloudAccount#private_key}

---

##### `private_key_wo`<sup>Optional</sup> <a name="private_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo"></a>

```python
private_key_wo: str
```

- *Type:* str

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo IntegrationNebiusCloudAccount#private_key_wo}

---

##### `private_key_wo_version`<sup>Optional</sup> <a name="private_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion"></a>

```python
private_key_wo_version: str
```

- *Type:* str

Version trigger for private_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo_version IntegrationNebiusCloudAccount#private_key_wo_version}

---

##### `public_key_id`<sup>Optional</sup> <a name="public_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId"></a>

```python
public_key_id: str
```

- *Type:* str

ID of the public key half of the authorized key pair. Omitted when unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#public_key_id IntegrationNebiusCloudAccount#public_key_id}

---

##### `static_api_key`<sup>Optional</sup> <a name="static_api_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey"></a>

```python
static_api_key: str
```

- *Type:* str

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `static_api_key_wo`. Prefer `static_api_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key IntegrationNebiusCloudAccount#static_api_key}

---

##### `static_api_key_wo`<sup>Optional</sup> <a name="static_api_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo"></a>

```python
static_api_key_wo: str
```

- *Type:* str

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo IntegrationNebiusCloudAccount#static_api_key_wo}

---

##### `static_api_key_wo_version`<sup>Optional</sup> <a name="static_api_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion"></a>

```python
static_api_key_wo_version: str
```

- *Type:* str

Version trigger for static_api_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo_version IntegrationNebiusCloudAccount#static_api_key_wo_version}

---

### IntegrationNebiusCloudAccountConfig <a name="IntegrationNebiusCloudAccountConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationNebiusCloudAccountAuthentication,
  name: str,
  settings: IntegrationNebiusCloudAccountSettings,
  dataflows: IntegrationNebiusCloudAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | Authentication configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | Settings configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | Data Datadog collects from Nebius Cloud, keyed by dataflow id. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication"></a>

```python
authentication: IntegrationNebiusCloudAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

Authentication configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

Settings configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationNebiusCloudAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

Data Datadog collects from Nebius Cloud, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}

---

### IntegrationNebiusCloudAccountDataflows <a name="IntegrationNebiusCloudAccountDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows(
  nebius_cloud_cost_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection = None,
  nebius_cloud_logs: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs = None,
  nebius_cloud_resources: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources = None,
  nebius_cloud_service_quota_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection">nebius_cloud_cost_collection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs">nebius_cloud_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources">nebius_cloud_resources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection">nebius_cloud_service_quota_collection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`. |

---

##### `nebius_cloud_cost_collection`<sup>Optional</sup> <a name="nebius_cloud_cost_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection"></a>

```python
nebius_cloud_cost_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_cost_collection IntegrationNebiusCloudAccount#nebius_cloud_cost_collection}

---

##### `nebius_cloud_logs`<sup>Optional</sup> <a name="nebius_cloud_logs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs"></a>

```python
nebius_cloud_logs: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_logs IntegrationNebiusCloudAccount#nebius_cloud_logs}

---

##### `nebius_cloud_resources`<sup>Optional</sup> <a name="nebius_cloud_resources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources"></a>

```python
nebius_cloud_resources: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_resources IntegrationNebiusCloudAccount#nebius_cloud_resources}

---

##### `nebius_cloud_service_quota_collection`<sup>Optional</sup> <a name="nebius_cloud_service_quota_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection"></a>

```python
nebius_cloud_service_quota_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_service_quota_collection IntegrationNebiusCloudAccount#nebius_cloud_service_quota_collection}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection(
  enabled: bool | IResolvable = None,
  settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | Settings of the Cloud Cost Management dataflow. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

Settings of the Cloud Cost Management dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings(
  access_key_id: str = None,
  access_key_secret: str = None,
  access_key_secret_wo: str = None,
  access_key_secret_wo_version: str = None,
  bucket_name: str = None,
  bucket_prefix_path: str = None,
  bucket_region: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId">access_key_id</a></code> | <code>str</code> | ID of the Nebius Object Storage access key used to read the cost export bucket. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret">access_key_secret</a></code> | <code>str</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo">access_key_secret_wo</a></code> | <code>str</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion">access_key_secret_wo_version</a></code> | <code>str</code> | Version trigger for access_key_secret_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName">bucket_name</a></code> | <code>str</code> | Name of the Nebius Object Storage bucket holding the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath">bucket_prefix_path</a></code> | <code>str</code> | Prefix path within the bucket that locates the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion">bucket_region</a></code> | <code>str</code> | Region of the Nebius Object Storage bucket, such as `eu-north1`. |

---

##### `access_key_id`<sup>Optional</sup> <a name="access_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

ID of the Nebius Object Storage access key used to read the cost export bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_id IntegrationNebiusCloudAccount#access_key_id}

---

##### `access_key_secret`<sup>Optional</sup> <a name="access_key_secret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret"></a>

```python
access_key_secret: str
```

- *Type:* str

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. Conflicts with `access_key_secret_wo`. Prefer `access_key_secret_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret IntegrationNebiusCloudAccount#access_key_secret}

---

##### `access_key_secret_wo`<sup>Optional</sup> <a name="access_key_secret_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo"></a>

```python
access_key_secret_wo: str
```

- *Type:* str

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo IntegrationNebiusCloudAccount#access_key_secret_wo}

---

##### `access_key_secret_wo_version`<sup>Optional</sup> <a name="access_key_secret_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion"></a>

```python
access_key_secret_wo_version: str
```

- *Type:* str

Version trigger for access_key_secret_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo_version IntegrationNebiusCloudAccount#access_key_secret_wo_version}

---

##### `bucket_name`<sup>Optional</sup> <a name="bucket_name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName"></a>

```python
bucket_name: str
```

- *Type:* str

Name of the Nebius Object Storage bucket holding the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_name IntegrationNebiusCloudAccount#bucket_name}

---

##### `bucket_prefix_path`<sup>Optional</sup> <a name="bucket_prefix_path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath"></a>

```python
bucket_prefix_path: str
```

- *Type:* str

Prefix path within the bucket that locates the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_prefix_path IntegrationNebiusCloudAccount#bucket_prefix_path}

---

##### `bucket_region`<sup>Optional</sup> <a name="bucket_region" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion"></a>

```python
bucket_region: str
```

- *Type:* str

Region of the Nebius Object Storage bucket, such as `eu-north1`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_region IntegrationNebiusCloudAccount#bucket_region}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs(
  enabled: bool | IResolvable = None,
  settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects logs. Absent when no service is enabled. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | Settings of the logs dataflow. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects logs. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

Settings of the logs dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings(
  enabled_services: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices">enabled_services</a></code> | <code>typing.List[str]</code> | Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled. |

---

##### `enabled_services`<sup>Optional</sup> <a name="enabled_services" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices"></a>

```python
enabled_services: typing.List[str]
```

- *Type:* typing.List[str]

Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled_services IntegrationNebiusCloudAccount#enabled_services}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudResources <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case collection runs when `authentication.public_key_id` is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountSettings <a name="IntegrationNebiusCloudAccountSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings(
  tenant_id: str,
  account_tags: typing.List[str] = None,
  metrics_config: IntegrationNebiusCloudAccountSettingsMetricsConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId">tenant_id</a></code> | <code>str</code> | ID of the Nebius tenant being monitored. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags">account_tags</a></code> | <code>typing.List[str]</code> | Tags applied to all data collected from this Nebius Cloud account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig">metrics_config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured. |

---

##### `tenant_id`<sup>Required</sup> <a name="tenant_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId"></a>

```python
tenant_id: str
```

- *Type:* str

ID of the Nebius tenant being monitored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#tenant_id IntegrationNebiusCloudAccount#tenant_id}

---

##### `account_tags`<sup>Optional</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags"></a>

```python
account_tags: typing.List[str]
```

- *Type:* typing.List[str]

Tags applied to all data collected from this Nebius Cloud account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#account_tags IntegrationNebiusCloudAccount#account_tags}

---

##### `metrics_config`<sup>Optional</sup> <a name="metrics_config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig"></a>

```python
metrics_config: IntegrationNebiusCloudAccountSettingsMetricsConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#metrics_config IntegrationNebiusCloudAccount#metrics_config}

---

### IntegrationNebiusCloudAccountSettingsMetricsConfig <a name="IntegrationNebiusCloudAccountSettingsMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig(
  cluster_filters: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters">cluster_filters</a></code> | <code>typing.List[str]</code> | Tag-filter rules limiting metric collection to matching Kubernetes clusters. |

---

##### `cluster_filters`<sup>Optional</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters"></a>

```python
cluster_filters: typing.List[str]
```

- *Type:* typing.List[str]

Tag-filter rules limiting metric collection to matching Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#cluster_filters IntegrationNebiusCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey">reset_private_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo">reset_private_key_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion">reset_private_key_wo_version</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId">reset_public_key_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey">reset_static_api_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo">reset_static_api_key_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion">reset_static_api_key_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_private_key` <a name="reset_private_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey"></a>

```python
def reset_private_key() -> None
```

##### `reset_private_key_wo` <a name="reset_private_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo"></a>

```python
def reset_private_key_wo() -> None
```

##### `reset_private_key_wo_version` <a name="reset_private_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion"></a>

```python
def reset_private_key_wo_version() -> None
```

##### `reset_public_key_id` <a name="reset_public_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId"></a>

```python
def reset_public_key_id() -> None
```

##### `reset_static_api_key` <a name="reset_static_api_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey"></a>

```python
def reset_static_api_key() -> None
```

##### `reset_static_api_key_wo` <a name="reset_static_api_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo"></a>

```python
def reset_static_api_key_wo() -> None
```

##### `reset_static_api_key_wo_version` <a name="reset_static_api_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion"></a>

```python
def reset_static_api_key_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput">private_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput">private_key_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput">private_key_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput">public_key_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput">service_account_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput">static_api_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput">static_api_key_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput">static_api_key_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey">private_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo">private_key_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion">private_key_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId">public_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId">service_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey">static_api_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo">static_api_key_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion">static_api_key_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `private_key_input`<sup>Optional</sup> <a name="private_key_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput"></a>

```python
private_key_input: str
```

- *Type:* str

---

##### `private_key_wo_input`<sup>Optional</sup> <a name="private_key_wo_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput"></a>

```python
private_key_wo_input: str
```

- *Type:* str

---

##### `private_key_wo_version_input`<sup>Optional</sup> <a name="private_key_wo_version_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput"></a>

```python
private_key_wo_version_input: str
```

- *Type:* str

---

##### `public_key_id_input`<sup>Optional</sup> <a name="public_key_id_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput"></a>

```python
public_key_id_input: str
```

- *Type:* str

---

##### `service_account_id_input`<sup>Optional</sup> <a name="service_account_id_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput"></a>

```python
service_account_id_input: str
```

- *Type:* str

---

##### `static_api_key_input`<sup>Optional</sup> <a name="static_api_key_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput"></a>

```python
static_api_key_input: str
```

- *Type:* str

---

##### `static_api_key_wo_input`<sup>Optional</sup> <a name="static_api_key_wo_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput"></a>

```python
static_api_key_wo_input: str
```

- *Type:* str

---

##### `static_api_key_wo_version_input`<sup>Optional</sup> <a name="static_api_key_wo_version_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput"></a>

```python
static_api_key_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `private_key`<sup>Required</sup> <a name="private_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey"></a>

```python
private_key: str
```

- *Type:* str

---

##### ~~`private_key_wo`~~<sup>Required</sup> <a name="private_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
private_key_wo: str
```

- *Type:* str

---

##### `private_key_wo_version`<sup>Required</sup> <a name="private_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion"></a>

```python
private_key_wo_version: str
```

- *Type:* str

---

##### `public_key_id`<sup>Required</sup> <a name="public_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId"></a>

```python
public_key_id: str
```

- *Type:* str

---

##### `service_account_id`<sup>Required</sup> <a name="service_account_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId"></a>

```python
service_account_id: str
```

- *Type:* str

---

##### `static_api_key`<sup>Required</sup> <a name="static_api_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey"></a>

```python
static_api_key: str
```

- *Type:* str

---

##### ~~`static_api_key_wo`~~<sup>Required</sup> <a name="static_api_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
static_api_key_wo: str
```

- *Type:* str

---

##### `static_api_key_wo_version`<sup>Required</sup> <a name="static_api_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion"></a>

```python
static_api_key_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---


### IntegrationNebiusCloudAccountAuthenticationOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth">put_nebius_cloud_integration_account_service_account_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth">reset_nebius_cloud_integration_account_service_account_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_nebius_cloud_integration_account_service_account_auth` <a name="put_nebius_cloud_integration_account_service_account_auth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```python
def put_nebius_cloud_integration_account_service_account_auth(
  service_account_id: str,
  auth_type: str = None,
  private_key: str = None,
  private_key_wo: str = None,
  private_key_wo_version: str = None,
  public_key_id: str = None,
  static_api_key: str = None,
  static_api_key_wo: str = None,
  static_api_key_wo_version: str = None
) -> None
```

###### `service_account_id`<sup>Required</sup> <a name="service_account_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.serviceAccountId"></a>

- *Type:* str

ID of the Nebius service account the account authenticates as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#service_account_id IntegrationNebiusCloudAccount#service_account_id}

---

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#auth_type IntegrationNebiusCloudAccount#auth_type}

---

###### `private_key`<sup>Optional</sup> <a name="private_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.privateKey"></a>

- *Type:* str

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `private_key_wo`. Prefer `private_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key IntegrationNebiusCloudAccount#private_key}

---

###### `private_key_wo`<sup>Optional</sup> <a name="private_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.privateKeyWo"></a>

- *Type:* str

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo IntegrationNebiusCloudAccount#private_key_wo}

---

###### `private_key_wo_version`<sup>Optional</sup> <a name="private_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.privateKeyWoVersion"></a>

- *Type:* str

Version trigger for private_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo_version IntegrationNebiusCloudAccount#private_key_wo_version}

---

###### `public_key_id`<sup>Optional</sup> <a name="public_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.publicKeyId"></a>

- *Type:* str

ID of the public key half of the authorized key pair. Omitted when unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#public_key_id IntegrationNebiusCloudAccount#public_key_id}

---

###### `static_api_key`<sup>Optional</sup> <a name="static_api_key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.staticApiKey"></a>

- *Type:* str

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `static_api_key_wo`. Prefer `static_api_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key IntegrationNebiusCloudAccount#static_api_key}

---

###### `static_api_key_wo`<sup>Optional</sup> <a name="static_api_key_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.staticApiKeyWo"></a>

- *Type:* str

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo IntegrationNebiusCloudAccount#static_api_key_wo}

---

###### `static_api_key_wo_version`<sup>Optional</sup> <a name="static_api_key_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.staticApiKeyWoVersion"></a>

- *Type:* str

Version trigger for static_api_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo_version IntegrationNebiusCloudAccount#static_api_key_wo_version}

---

##### `reset_nebius_cloud_integration_account_service_account_auth` <a name="reset_nebius_cloud_integration_account_service_account_auth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```python
def reset_nebius_cloud_integration_account_service_account_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth">nebius_cloud_integration_account_service_account_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput">nebius_cloud_integration_account_service_account_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `nebius_cloud_integration_account_service_account_auth`<sup>Required</sup> <a name="nebius_cloud_integration_account_service_account_auth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```python
nebius_cloud_integration_account_service_account_auth: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a>

---

##### `nebius_cloud_integration_account_service_account_auth_input`<sup>Optional</sup> <a name="nebius_cloud_integration_account_service_account_auth_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput"></a>

```python
nebius_cloud_integration_account_service_account_auth_input: IResolvable | IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings">reset_settings</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings"></a>

```python
def put_settings(
  access_key_id: str = None,
  access_key_secret: str = None,
  access_key_secret_wo: str = None,
  access_key_secret_wo_version: str = None,
  bucket_name: str = None,
  bucket_prefix_path: str = None,
  bucket_region: str = None
) -> None
```

###### `access_key_id`<sup>Optional</sup> <a name="access_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.accessKeyId"></a>

- *Type:* str

ID of the Nebius Object Storage access key used to read the cost export bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_id IntegrationNebiusCloudAccount#access_key_id}

---

###### `access_key_secret`<sup>Optional</sup> <a name="access_key_secret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.accessKeySecret"></a>

- *Type:* str

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. Conflicts with `access_key_secret_wo`. Prefer `access_key_secret_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret IntegrationNebiusCloudAccount#access_key_secret}

---

###### `access_key_secret_wo`<sup>Optional</sup> <a name="access_key_secret_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.accessKeySecretWo"></a>

- *Type:* str

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo IntegrationNebiusCloudAccount#access_key_secret_wo}

---

###### `access_key_secret_wo_version`<sup>Optional</sup> <a name="access_key_secret_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.accessKeySecretWoVersion"></a>

- *Type:* str

Version trigger for access_key_secret_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo_version IntegrationNebiusCloudAccount#access_key_secret_wo_version}

---

###### `bucket_name`<sup>Optional</sup> <a name="bucket_name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.bucketName"></a>

- *Type:* str

Name of the Nebius Object Storage bucket holding the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_name IntegrationNebiusCloudAccount#bucket_name}

---

###### `bucket_prefix_path`<sup>Optional</sup> <a name="bucket_prefix_path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.bucketPrefixPath"></a>

- *Type:* str

Prefix path within the bucket that locates the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_prefix_path IntegrationNebiusCloudAccount#bucket_prefix_path}

---

###### `bucket_region`<sup>Optional</sup> <a name="bucket_region" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.bucketRegion"></a>

- *Type:* str

Region of the Nebius Object Storage bucket, such as `eu-north1`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_region IntegrationNebiusCloudAccount#bucket_region}

---

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_settings` <a name="reset_settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings"></a>

```python
def reset_settings() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId">reset_access_key_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret">reset_access_key_secret</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo">reset_access_key_secret_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion">reset_access_key_secret_wo_version</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName">reset_bucket_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath">reset_bucket_prefix_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion">reset_bucket_region</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_access_key_id` <a name="reset_access_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId"></a>

```python
def reset_access_key_id() -> None
```

##### `reset_access_key_secret` <a name="reset_access_key_secret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret"></a>

```python
def reset_access_key_secret() -> None
```

##### `reset_access_key_secret_wo` <a name="reset_access_key_secret_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo"></a>

```python
def reset_access_key_secret_wo() -> None
```

##### `reset_access_key_secret_wo_version` <a name="reset_access_key_secret_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion"></a>

```python
def reset_access_key_secret_wo_version() -> None
```

##### `reset_bucket_name` <a name="reset_bucket_name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName"></a>

```python
def reset_bucket_name() -> None
```

##### `reset_bucket_prefix_path` <a name="reset_bucket_prefix_path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath"></a>

```python
def reset_bucket_prefix_path() -> None
```

##### `reset_bucket_region` <a name="reset_bucket_region" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion"></a>

```python
def reset_bucket_region() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput">access_key_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput">access_key_secret_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput">access_key_secret_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput">access_key_secret_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput">bucket_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput">bucket_prefix_path_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput">bucket_region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId">access_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret">access_key_secret</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo">access_key_secret_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion">access_key_secret_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName">bucket_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath">bucket_prefix_path</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion">bucket_region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_key_id_input`<sup>Optional</sup> <a name="access_key_id_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput"></a>

```python
access_key_id_input: str
```

- *Type:* str

---

##### `access_key_secret_input`<sup>Optional</sup> <a name="access_key_secret_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput"></a>

```python
access_key_secret_input: str
```

- *Type:* str

---

##### `access_key_secret_wo_input`<sup>Optional</sup> <a name="access_key_secret_wo_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput"></a>

```python
access_key_secret_wo_input: str
```

- *Type:* str

---

##### `access_key_secret_wo_version_input`<sup>Optional</sup> <a name="access_key_secret_wo_version_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput"></a>

```python
access_key_secret_wo_version_input: str
```

- *Type:* str

---

##### `bucket_name_input`<sup>Optional</sup> <a name="bucket_name_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput"></a>

```python
bucket_name_input: str
```

- *Type:* str

---

##### `bucket_prefix_path_input`<sup>Optional</sup> <a name="bucket_prefix_path_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput"></a>

```python
bucket_prefix_path_input: str
```

- *Type:* str

---

##### `bucket_region_input`<sup>Optional</sup> <a name="bucket_region_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput"></a>

```python
bucket_region_input: str
```

- *Type:* str

---

##### `access_key_id`<sup>Required</sup> <a name="access_key_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId"></a>

```python
access_key_id: str
```

- *Type:* str

---

##### `access_key_secret`<sup>Required</sup> <a name="access_key_secret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret"></a>

```python
access_key_secret: str
```

- *Type:* str

---

##### ~~`access_key_secret_wo`~~<sup>Required</sup> <a name="access_key_secret_wo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
access_key_secret_wo: str
```

- *Type:* str

---

##### `access_key_secret_wo_version`<sup>Required</sup> <a name="access_key_secret_wo_version" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion"></a>

```python
access_key_secret_wo_version: str
```

- *Type:* str

---

##### `bucket_name`<sup>Required</sup> <a name="bucket_name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName"></a>

```python
bucket_name: str
```

- *Type:* str

---

##### `bucket_prefix_path`<sup>Required</sup> <a name="bucket_prefix_path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath"></a>

```python
bucket_prefix_path: str
```

- *Type:* str

---

##### `bucket_region`<sup>Required</sup> <a name="bucket_region" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion"></a>

```python
bucket_region: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings">reset_settings</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings"></a>

```python
def put_settings(
  enabled_services: typing.List[str] = None
) -> None
```

###### `enabled_services`<sup>Optional</sup> <a name="enabled_services" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings.parameter.enabledServices"></a>

- *Type:* typing.List[str]

Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled_services IntegrationNebiusCloudAccount#enabled_services}

---

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_settings` <a name="reset_settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings"></a>

```python
def reset_settings() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings"></a>

```python
settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices">reset_enabled_services</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled_services` <a name="reset_enabled_services" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices"></a>

```python
def reset_enabled_services() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput">enabled_services_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices">enabled_services</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_services_input`<sup>Optional</sup> <a name="enabled_services_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput"></a>

```python
enabled_services_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `enabled_services`<sup>Required</sup> <a name="enabled_services" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices"></a>

```python
enabled_services: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudResources
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---


### IntegrationNebiusCloudAccountDataflowsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection">put_nebius_cloud_cost_collection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs">put_nebius_cloud_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources">put_nebius_cloud_resources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection">put_nebius_cloud_service_quota_collection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection">reset_nebius_cloud_cost_collection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs">reset_nebius_cloud_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources">reset_nebius_cloud_resources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection">reset_nebius_cloud_service_quota_collection</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_nebius_cloud_cost_collection` <a name="put_nebius_cloud_cost_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection"></a>

```python
def put_nebius_cloud_cost_collection(
  enabled: bool | IResolvable = None,
  settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

###### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

Settings of the Cloud Cost Management dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `put_nebius_cloud_logs` <a name="put_nebius_cloud_logs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs"></a>

```python
def put_nebius_cloud_logs(
  enabled: bool | IResolvable = None,
  settings: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects logs. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

###### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

Settings of the logs dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `put_nebius_cloud_resources` <a name="put_nebius_cloud_resources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources"></a>

```python
def put_nebius_cloud_resources(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case collection runs when `authentication.public_key_id` is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `put_nebius_cloud_service_quota_collection` <a name="put_nebius_cloud_service_quota_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection"></a>

```python
def put_nebius_cloud_service_quota_collection(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `reset_nebius_cloud_cost_collection` <a name="reset_nebius_cloud_cost_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection"></a>

```python
def reset_nebius_cloud_cost_collection() -> None
```

##### `reset_nebius_cloud_logs` <a name="reset_nebius_cloud_logs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs"></a>

```python
def reset_nebius_cloud_logs() -> None
```

##### `reset_nebius_cloud_resources` <a name="reset_nebius_cloud_resources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources"></a>

```python
def reset_nebius_cloud_resources() -> None
```

##### `reset_nebius_cloud_service_quota_collection` <a name="reset_nebius_cloud_service_quota_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection"></a>

```python
def reset_nebius_cloud_service_quota_collection() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection">nebius_cloud_cost_collection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs">nebius_cloud_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources">nebius_cloud_resources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection">nebius_cloud_service_quota_collection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput">nebius_cloud_cost_collection_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput">nebius_cloud_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput">nebius_cloud_resources_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput">nebius_cloud_service_quota_collection_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `nebius_cloud_cost_collection`<sup>Required</sup> <a name="nebius_cloud_cost_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection"></a>

```python
nebius_cloud_cost_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a>

---

##### `nebius_cloud_logs`<sup>Required</sup> <a name="nebius_cloud_logs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs"></a>

```python
nebius_cloud_logs: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a>

---

##### `nebius_cloud_resources`<sup>Required</sup> <a name="nebius_cloud_resources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources"></a>

```python
nebius_cloud_resources: IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a>

---

##### `nebius_cloud_service_quota_collection`<sup>Required</sup> <a name="nebius_cloud_service_quota_collection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection"></a>

```python
nebius_cloud_service_quota_collection: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a>

---

##### `nebius_cloud_cost_collection_input`<sup>Optional</sup> <a name="nebius_cloud_cost_collection_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput"></a>

```python
nebius_cloud_cost_collection_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---

##### `nebius_cloud_logs_input`<sup>Optional</sup> <a name="nebius_cloud_logs_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput"></a>

```python
nebius_cloud_logs_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---

##### `nebius_cloud_resources_input`<sup>Optional</sup> <a name="nebius_cloud_resources_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput"></a>

```python
nebius_cloud_resources_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudResources
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---

##### `nebius_cloud_service_quota_collection_input`<sup>Optional</sup> <a name="nebius_cloud_service_quota_collection_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput"></a>

```python
nebius_cloud_service_quota_collection_input: IResolvable | IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---


### IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference <a name="IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters">reset_cluster_filters</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_cluster_filters` <a name="reset_cluster_filters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters"></a>

```python
def reset_cluster_filters() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput">cluster_filters_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters">cluster_filters</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cluster_filters_input`<sup>Optional</sup> <a name="cluster_filters_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput"></a>

```python
cluster_filters_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `cluster_filters`<sup>Required</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters"></a>

```python
cluster_filters: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountSettingsMetricsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---


### IntegrationNebiusCloudAccountSettingsOutputReference <a name="IntegrationNebiusCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_nebius_cloud_account

integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig">put_metrics_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags">reset_account_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig">reset_metrics_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_metrics_config` <a name="put_metrics_config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig"></a>

```python
def put_metrics_config(
  cluster_filters: typing.List[str] = None
) -> None
```

###### `cluster_filters`<sup>Optional</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig.parameter.clusterFilters"></a>

- *Type:* typing.List[str]

Tag-filter rules limiting metric collection to matching Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#cluster_filters IntegrationNebiusCloudAccount#cluster_filters}

---

##### `reset_account_tags` <a name="reset_account_tags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags"></a>

```python
def reset_account_tags() -> None
```

##### `reset_metrics_config` <a name="reset_metrics_config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig"></a>

```python
def reset_metrics_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig">metrics_config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput">account_tags_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput">metrics_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput">tenant_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags">account_tags</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId">tenant_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `metrics_config`<sup>Required</sup> <a name="metrics_config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig"></a>

```python
metrics_config: IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a>

---

##### `account_tags_input`<sup>Optional</sup> <a name="account_tags_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```python
account_tags_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `metrics_config_input`<sup>Optional</sup> <a name="metrics_config_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput"></a>

```python
metrics_config_input: IResolvable | IntegrationNebiusCloudAccountSettingsMetricsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---

##### `tenant_id_input`<sup>Optional</sup> <a name="tenant_id_input" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput"></a>

```python
tenant_id_input: str
```

- *Type:* str

---

##### `account_tags`<sup>Required</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags"></a>

```python
account_tags: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `tenant_id`<sup>Required</sup> <a name="tenant_id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId"></a>

```python
tenant_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationNebiusCloudAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---



