# `integrationCoreweaveCloudAccount` Submodule <a name="`integrationCoreweaveCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationCoreweaveCloudAccount <a name="IntegrationCoreweaveCloudAccount" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationCoreweaveCloudAccountAuthentication,
  name: str,
  settings: IntegrationCoreweaveCloudAccountSettings,
  dataflows: IntegrationCoreweaveCloudAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication"></a>

```python
def put_authentication(
  core_weave_cloud_integration_account_api_token_auth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth = None
) -> None
```

###### `core_weave_cloud_integration_account_api_token_auth`<sup>Optional</sup> <a name="core_weave_cloud_integration_account_api_token_auth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication.parameter.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

The API token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows"></a>

```python
def put_dataflows(
  coreweave_cloud_logs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs = None,
  coreweave_cloud_metrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics = None
) -> None
```

###### `coreweave_cloud_logs`<sup>Optional</sup> <a name="coreweave_cloud_logs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows.parameter.coreweaveCloudLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`.

Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}

---

###### `coreweave_cloud_metrics`<sup>Optional</sup> <a name="coreweave_cloud_metrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows.parameter.coreweaveCloudMetrics"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings"></a>

```python
def put_settings(
  account_tags: typing.List[str] = None,
  cluster_filters: typing.List[str] = None
) -> None
```

###### `account_tags`<sup>Optional</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings.parameter.accountTags"></a>

- *Type:* typing.List[str]

Tags added to all data collected from this CoreWeave account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}

---

###### `cluster_filters`<sup>Optional</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings.parameter.clusterFilters"></a>

- *Type:* typing.List[str]

Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationCoreweaveCloudAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationCoreweaveCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationCoreweaveCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication"></a>

```python
authentication: IntegrationCoreweaveCloudAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows"></a>

```python
dataflows: IntegrationCoreweaveCloudAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings"></a>

```python
settings: IntegrationCoreweaveCloudAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationCoreweaveCloudAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationCoreweaveCloudAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationCoreweaveCloudAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationCoreweaveCloudAccountAuthentication <a name="IntegrationCoreweaveCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication(
  core_weave_cloud_integration_account_api_token_auth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth">core_weave_cloud_integration_account_api_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | The API token authentication method configured on the account. |

---

##### `core_weave_cloud_integration_account_api_token_auth`<sup>Optional</sup> <a name="core_weave_cloud_integration_account_api_token_auth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```python
core_weave_cloud_integration_account_api_token_auth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

The API token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}

---

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth(
  api_token: str = None,
  api_token_wo: str = None,
  api_token_wo_version: str = None,
  auth_type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken">api_token</a></code> | <code>str</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo">api_token_wo</a></code> | <code>str</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion">api_token_wo_version</a></code> | <code>str</code> | Version trigger for api_token_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`. |

---

##### `api_token`<sup>Optional</sup> <a name="api_token" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken"></a>

```python
api_token: str
```

- *Type:* str

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}

---

##### `api_token_wo`<sup>Optional</sup> <a name="api_token_wo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo"></a>

```python
api_token_wo: str
```

- *Type:* str

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}

---

##### `api_token_wo_version`<sup>Optional</sup> <a name="api_token_wo_version" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion"></a>

```python
api_token_wo_version: str
```

- *Type:* str

Version trigger for api_token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}

---

### IntegrationCoreweaveCloudAccountConfig <a name="IntegrationCoreweaveCloudAccountConfig" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationCoreweaveCloudAccountAuthentication,
  name: str,
  settings: IntegrationCoreweaveCloudAccountSettings,
  dataflows: IntegrationCoreweaveCloudAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication"></a>

```python
authentication: IntegrationCoreweaveCloudAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings"></a>

```python
settings: IntegrationCoreweaveCloudAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationCoreweaveCloudAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

### IntegrationCoreweaveCloudAccountDataflows <a name="IntegrationCoreweaveCloudAccountDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows(
  coreweave_cloud_logs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs = None,
  coreweave_cloud_metrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs">coreweave_cloud_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics">coreweave_cloud_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those. |

---

##### `coreweave_cloud_logs`<sup>Optional</sup> <a name="coreweave_cloud_logs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs"></a>

```python
coreweave_cloud_logs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`.

Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}

---

##### `coreweave_cloud_metrics`<sup>Optional</sup> <a name="coreweave_cloud_metrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics"></a>

```python
coreweave_cloud_metrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountSettings <a name="IntegrationCoreweaveCloudAccountSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings(
  account_tags: typing.List[str] = None,
  cluster_filters: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags">account_tags</a></code> | <code>typing.List[str]</code> | Tags added to all data collected from this CoreWeave account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters">cluster_filters</a></code> | <code>typing.List[str]</code> | Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured. |

---

##### `account_tags`<sup>Optional</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags"></a>

```python
account_tags: typing.List[str]
```

- *Type:* typing.List[str]

Tags added to all data collected from this CoreWeave account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}

---

##### `cluster_filters`<sup>Optional</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters"></a>

```python
cluster_filters: typing.List[str]
```

- *Type:* typing.List[str]

Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken">reset_api_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo">reset_api_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion">reset_api_token_wo_version</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_api_token` <a name="reset_api_token" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken"></a>

```python
def reset_api_token() -> None
```

##### `reset_api_token_wo` <a name="reset_api_token_wo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo"></a>

```python
def reset_api_token_wo() -> None
```

##### `reset_api_token_wo_version` <a name="reset_api_token_wo_version" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion"></a>

```python
def reset_api_token_wo_version() -> None
```

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput">api_token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput">api_token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput">api_token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken">api_token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo">api_token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion">api_token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `api_token_input`<sup>Optional</sup> <a name="api_token_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput"></a>

```python
api_token_input: str
```

- *Type:* str

---

##### `api_token_wo_input`<sup>Optional</sup> <a name="api_token_wo_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput"></a>

```python
api_token_wo_input: str
```

- *Type:* str

---

##### `api_token_wo_version_input`<sup>Optional</sup> <a name="api_token_wo_version_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput"></a>

```python
api_token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `api_token`<sup>Required</sup> <a name="api_token" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken"></a>

```python
api_token: str
```

- *Type:* str

---

##### ~~`api_token_wo`~~<sup>Required</sup> <a name="api_token_wo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
api_token_wo: str
```

- *Type:* str

---

##### `api_token_wo_version`<sup>Required</sup> <a name="api_token_wo_version" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion"></a>

```python
api_token_wo_version: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---


### IntegrationCoreweaveCloudAccountAuthenticationOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth">put_core_weave_cloud_integration_account_api_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth">reset_core_weave_cloud_integration_account_api_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_core_weave_cloud_integration_account_api_token_auth` <a name="put_core_weave_cloud_integration_account_api_token_auth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```python
def put_core_weave_cloud_integration_account_api_token_auth(
  api_token: str = None,
  api_token_wo: str = None,
  api_token_wo_version: str = None,
  auth_type: str = None
) -> None
```

###### `api_token`<sup>Optional</sup> <a name="api_token" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.apiToken"></a>

- *Type:* str

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}

---

###### `api_token_wo`<sup>Optional</sup> <a name="api_token_wo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.apiTokenWo"></a>

- *Type:* str

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}

---

###### `api_token_wo_version`<sup>Optional</sup> <a name="api_token_wo_version" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.apiTokenWoVersion"></a>

- *Type:* str

Version trigger for api_token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}

---

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}

---

##### `reset_core_weave_cloud_integration_account_api_token_auth` <a name="reset_core_weave_cloud_integration_account_api_token_auth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```python
def reset_core_weave_cloud_integration_account_api_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth">core_weave_cloud_integration_account_api_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput">core_weave_cloud_integration_account_api_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `core_weave_cloud_integration_account_api_token_auth`<sup>Required</sup> <a name="core_weave_cloud_integration_account_api_token_auth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```python
core_weave_cloud_integration_account_api_token_auth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a>

---

##### `core_weave_cloud_integration_account_api_token_auth_input`<sup>Optional</sup> <a name="core_weave_cloud_integration_account_api_token_auth_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput"></a>

```python
core_weave_cloud_integration_account_api_token_auth_input: IResolvable | IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---


### IntegrationCoreweaveCloudAccountDataflowsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs">put_coreweave_cloud_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics">put_coreweave_cloud_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs">reset_coreweave_cloud_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics">reset_coreweave_cloud_metrics</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_coreweave_cloud_logs` <a name="put_coreweave_cloud_logs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs"></a>

```python
def put_coreweave_cloud_logs(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

##### `put_coreweave_cloud_metrics` <a name="put_coreweave_cloud_metrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics"></a>

```python
def put_coreweave_cloud_metrics(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

##### `reset_coreweave_cloud_logs` <a name="reset_coreweave_cloud_logs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs"></a>

```python
def reset_coreweave_cloud_logs() -> None
```

##### `reset_coreweave_cloud_metrics` <a name="reset_coreweave_cloud_metrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics"></a>

```python
def reset_coreweave_cloud_metrics() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs">coreweave_cloud_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics">coreweave_cloud_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput">coreweave_cloud_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput">coreweave_cloud_metrics_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `coreweave_cloud_logs`<sup>Required</sup> <a name="coreweave_cloud_logs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs"></a>

```python
coreweave_cloud_logs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a>

---

##### `coreweave_cloud_metrics`<sup>Required</sup> <a name="coreweave_cloud_metrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics"></a>

```python
coreweave_cloud_metrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a>

---

##### `coreweave_cloud_logs_input`<sup>Optional</sup> <a name="coreweave_cloud_logs_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput"></a>

```python
coreweave_cloud_logs_input: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `coreweave_cloud_metrics_input`<sup>Optional</sup> <a name="coreweave_cloud_metrics_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput"></a>

```python
coreweave_cloud_metrics_input: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---


### IntegrationCoreweaveCloudAccountSettingsOutputReference <a name="IntegrationCoreweaveCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_coreweave_cloud_account

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags">reset_account_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters">reset_cluster_filters</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_account_tags` <a name="reset_account_tags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags"></a>

```python
def reset_account_tags() -> None
```

##### `reset_cluster_filters` <a name="reset_cluster_filters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters"></a>

```python
def reset_cluster_filters() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput">account_tags_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput">cluster_filters_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags">account_tags</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters">cluster_filters</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `account_tags_input`<sup>Optional</sup> <a name="account_tags_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```python
account_tags_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `cluster_filters_input`<sup>Optional</sup> <a name="cluster_filters_input" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput"></a>

```python
cluster_filters_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `account_tags`<sup>Required</sup> <a name="account_tags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags"></a>

```python
account_tags: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `cluster_filters`<sup>Required</sup> <a name="cluster_filters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters"></a>

```python
cluster_filters: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationCoreweaveCloudAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---



