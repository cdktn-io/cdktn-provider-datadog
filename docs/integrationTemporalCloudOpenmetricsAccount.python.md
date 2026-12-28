# `integrationTemporalCloudOpenmetricsAccount` Submodule <a name="`integrationTemporalCloudOpenmetricsAccount` Submodule" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationTemporalCloudOpenmetricsAccount <a name="IntegrationTemporalCloudOpenmetricsAccount" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account | datadog_integration_temporal_cloud_openmetrics_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationTemporalCloudOpenmetricsAccountAuthentication,
  name: str,
  settings: IntegrationTemporalCloudOpenmetricsAccountSettings
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | Authentication configured on the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | Settings configured on the Temporal Cloud OpenMetrics integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

Authentication configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#authentication | IntegrationTemporalCloudOpenmetricsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#name | IntegrationTemporalCloudOpenmetricsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

Settings configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#settings | IntegrationTemporalCloudOpenmetricsAccount#settings}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings">put_settings</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication"></a>

```python
def put_authentication(
  temporal_cloud_open_metrics_integration_account_bearer_token_auth: IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `temporal_cloud_open_metrics_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="temporal_cloud_open_metrics_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication.parameter.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#temporal_cloud_open_metrics_integration_account_bearer_token_auth | IntegrationTemporalCloudOpenmetricsAccount#temporal_cloud_open_metrics_integration_account_bearer_token_auth}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings"></a>

```python
def put_settings(
  include_opt_in_labels: bool | IResolvable = None,
  namespaces_to_include: str = None
) -> None
```

###### `include_opt_in_labels`<sup>Optional</sup> <a name="include_opt_in_labels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings.parameter.includeOptInLabels"></a>

- *Type:* bool | cdktn.IResolvable

When enabled, Datadog collects Temporal Cloud's [opt-in labels](https://docs.temporal.io/cloud/metrics/openmetrics/metrics-reference#opt-in-labels) (activity type, worker deployment name, and worker build ID) for more granularity on your existing metrics. Enabling them may increase metric collection latency.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#include_opt_in_labels | IntegrationTemporalCloudOpenmetricsAccount#include_opt_in_labels}

---

###### `namespaces_to_include`<sup>Optional</sup> <a name="namespaces_to_include" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings.parameter.namespacesToInclude"></a>

- *Type:* str

Comma-separated list of Temporal Cloud namespaces to collect metrics for.

An entry can use `*` as a wildcard. For example, `prod-*` matches every namespace starting with `prod-`. Empty or absent when metrics are collected for all namespaces.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#namespaces_to_include | IntegrationTemporalCloudOpenmetricsAccount#namespaces_to_include}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationTemporalCloudOpenmetricsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationTemporalCloudOpenmetricsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationTemporalCloudOpenmetricsAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationTemporalCloudOpenmetricsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationTemporalCloudOpenmetricsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference">IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authentication"></a>

```python
authentication: IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dataflows"></a>

```python
dataflows: IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settings"></a>

```python
settings: IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference">IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationTemporalCloudOpenmetricsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationTemporalCloudOpenmetricsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationTemporalCloudOpenmetricsAccountAuthentication <a name="IntegrationTemporalCloudOpenmetricsAccountAuthentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication(
  temporal_cloud_open_metrics_integration_account_bearer_token_auth: IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">temporal_cloud_open_metrics_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `temporal_cloud_open_metrics_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="temporal_cloud_open_metrics_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```python
temporal_cloud_open_metrics_integration_account_bearer_token_auth: IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#temporal_cloud_open_metrics_integration_account_bearer_token_auth | IntegrationTemporalCloudOpenmetricsAccount#temporal_cloud_open_metrics_integration_account_bearer_token_auth}

---

### IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Secret token used to authenticate with Temporal Cloud. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Secret token used to authenticate with Temporal Cloud. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#auth_type | IntegrationTemporalCloudOpenmetricsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Secret token used to authenticate with Temporal Cloud.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token | IntegrationTemporalCloudOpenmetricsAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Secret token used to authenticate with Temporal Cloud.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo | IntegrationTemporalCloudOpenmetricsAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo_version | IntegrationTemporalCloudOpenmetricsAccount#token_wo_version}

---

### IntegrationTemporalCloudOpenmetricsAccountConfig <a name="IntegrationTemporalCloudOpenmetricsAccountConfig" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationTemporalCloudOpenmetricsAccountAuthentication,
  name: str,
  settings: IntegrationTemporalCloudOpenmetricsAccountSettings
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | Authentication configured on the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | Settings configured on the Temporal Cloud OpenMetrics integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.authentication"></a>

```python
authentication: IntegrationTemporalCloudOpenmetricsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

Authentication configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#authentication | IntegrationTemporalCloudOpenmetricsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#name | IntegrationTemporalCloudOpenmetricsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.settings"></a>

```python
settings: IntegrationTemporalCloudOpenmetricsAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

Settings configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#settings | IntegrationTemporalCloudOpenmetricsAccount#settings}

---

### IntegrationTemporalCloudOpenmetricsAccountDataflows <a name="IntegrationTemporalCloudOpenmetricsAccountDataflows" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows()
```


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics()
```


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus()
```


### IntegrationTemporalCloudOpenmetricsAccountSettings <a name="IntegrationTemporalCloudOpenmetricsAccountSettings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings(
  include_opt_in_labels: bool | IResolvable = None,
  namespaces_to_include: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.includeOptInLabels">include_opt_in_labels</a></code> | <code>bool \| cdktn.IResolvable</code> | When enabled, Datadog collects Temporal Cloud's [opt-in labels](https://docs.temporal.io/cloud/metrics/openmetrics/metrics-reference#opt-in-labels) (activity type, worker deployment name, and worker build ID) for more granularity on your existing metrics. Enabling them may increase metric collection latency. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.namespacesToInclude">namespaces_to_include</a></code> | <code>str</code> | Comma-separated list of Temporal Cloud namespaces to collect metrics for. |

---

##### `include_opt_in_labels`<sup>Optional</sup> <a name="include_opt_in_labels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.includeOptInLabels"></a>

```python
include_opt_in_labels: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

When enabled, Datadog collects Temporal Cloud's [opt-in labels](https://docs.temporal.io/cloud/metrics/openmetrics/metrics-reference#opt-in-labels) (activity type, worker deployment name, and worker build ID) for more granularity on your existing metrics. Enabling them may increase metric collection latency.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#include_opt_in_labels | IntegrationTemporalCloudOpenmetricsAccount#include_opt_in_labels}

---

##### `namespaces_to_include`<sup>Optional</sup> <a name="namespaces_to_include" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.namespacesToInclude"></a>

```python
namespaces_to_include: str
```

- *Type:* str

Comma-separated list of Temporal Cloud namespaces to collect metrics for.

An entry can use `*` as a wildcard. For example, `prod-*` matches every namespace starting with `prod-`. Empty or absent when metrics are collected for all namespaces.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#namespaces_to_include | IntegrationTemporalCloudOpenmetricsAccount#namespaces_to_include}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">put_temporal_cloud_open_metrics_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">reset_temporal_cloud_open_metrics_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_temporal_cloud_open_metrics_integration_account_bearer_token_auth` <a name="put_temporal_cloud_open_metrics_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```python
def put_temporal_cloud_open_metrics_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#auth_type | IntegrationTemporalCloudOpenmetricsAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Secret token used to authenticate with Temporal Cloud.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token | IntegrationTemporalCloudOpenmetricsAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Secret token used to authenticate with Temporal Cloud.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo | IntegrationTemporalCloudOpenmetricsAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo_version | IntegrationTemporalCloudOpenmetricsAccount#token_wo_version}

---

##### `reset_temporal_cloud_open_metrics_integration_account_bearer_token_auth` <a name="reset_temporal_cloud_open_metrics_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```python
def reset_temporal_cloud_open_metrics_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">temporal_cloud_open_metrics_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput">temporal_cloud_open_metrics_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `temporal_cloud_open_metrics_integration_account_bearer_token_auth`<sup>Required</sup> <a name="temporal_cloud_open_metrics_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```python
temporal_cloud_open_metrics_integration_account_bearer_token_auth: IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `temporal_cloud_open_metrics_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="temporal_cloud_open_metrics_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput"></a>

```python
temporal_cloud_open_metrics_integration_account_bearer_token_auth_input: IResolvable | IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationTemporalCloudOpenmetricsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

---


### IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.temporalCloudOpenmetricsMetrics">temporal_cloud_openmetrics_metrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows">IntegrationTemporalCloudOpenmetricsAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `temporal_cloud_openmetrics_metrics`<sup>Required</sup> <a name="temporal_cloud_openmetrics_metrics" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.temporalCloudOpenmetricsMetrics"></a>

```python
temporal_cloud_openmetrics_metrics: IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationTemporalCloudOpenmetricsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows">IntegrationTemporalCloudOpenmetricsAccountDataflows</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.status"></a>

```python
status: IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus</a>

---


### IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_temporal_cloud_openmetrics_account

integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetIncludeOptInLabels">reset_include_opt_in_labels</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetNamespacesToInclude">reset_namespaces_to_include</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_include_opt_in_labels` <a name="reset_include_opt_in_labels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetIncludeOptInLabels"></a>

```python
def reset_include_opt_in_labels() -> None
```

##### `reset_namespaces_to_include` <a name="reset_namespaces_to_include" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetNamespacesToInclude"></a>

```python
def reset_namespaces_to_include() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabelsInput">include_opt_in_labels_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToIncludeInput">namespaces_to_include_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabels">include_opt_in_labels</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToInclude">namespaces_to_include</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `include_opt_in_labels_input`<sup>Optional</sup> <a name="include_opt_in_labels_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabelsInput"></a>

```python
include_opt_in_labels_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `namespaces_to_include_input`<sup>Optional</sup> <a name="namespaces_to_include_input" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToIncludeInput"></a>

```python
namespaces_to_include_input: str
```

- *Type:* str

---

##### `include_opt_in_labels`<sup>Required</sup> <a name="include_opt_in_labels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabels"></a>

```python
include_opt_in_labels: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `namespaces_to_include`<sup>Required</sup> <a name="namespaces_to_include" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToInclude"></a>

```python
namespaces_to_include: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationTemporalCloudOpenmetricsAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

---



