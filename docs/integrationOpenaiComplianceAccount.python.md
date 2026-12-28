# `integrationOpenaiComplianceAccount` Submodule <a name="`integrationOpenaiComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiComplianceAccount <a name="IntegrationOpenaiComplianceAccount" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account | datadog_integration_openai_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiComplianceAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiComplianceAccountSettings,
  dataflows: IntegrationOpenaiComplianceAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | Authentication configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | Settings configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

Authentication configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication | IntegrationOpenaiComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name | IntegrationOpenaiComplianceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

Settings configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings | IntegrationOpenaiComplianceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows | IntegrationOpenaiComplianceAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication"></a>

```python
def put_authentication(
  open_ai_compliance_integration_account_bearer_token_auth: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `open_ai_compliance_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication.parameter.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#open_ai_compliance_integration_account_bearer_token_auth | IntegrationOpenaiComplianceAccount#open_ai_compliance_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows"></a>

```python
def put_dataflows(
  openai_compliance_agent_console: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole = None,
  openai_compliance_app_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs = None,
  openai_compliance_app_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs = None,
  openai_compliance_audit_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs = None,
  openai_compliance_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs = None,
  openai_compliance_codex_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs = None,
  openai_compliance_codex_security_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs = None,
  openai_compliance_conversation_messages: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages = None
) -> None
```

###### `openai_compliance_agent_console`<sup>Optional</sup> <a name="openai_compliance_agent_console" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceAgentConsole"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

ChatGPT conversation messages, shown in Agent Console.

Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_agent_console | IntegrationOpenaiComplianceAccount#openai_compliance_agent_console}

---

###### `openai_compliance_app_auth_logs`<sup>Optional</sup> <a name="openai_compliance_app_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceAppAuthLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_auth_logs}

---

###### `openai_compliance_app_logs`<sup>Optional</sup> <a name="openai_compliance_app_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceAppLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_logs}

---

###### `openai_compliance_audit_logs`<sup>Optional</sup> <a name="openai_compliance_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceAuditLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_audit_logs | IntegrationOpenaiComplianceAccount#openai_compliance_audit_logs}

---

###### `openai_compliance_auth_logs`<sup>Optional</sup> <a name="openai_compliance_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceAuthLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_auth_logs}

---

###### `openai_compliance_codex_logs`<sup>Optional</sup> <a name="openai_compliance_codex_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceCodexLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_logs}

---

###### `openai_compliance_codex_security_logs`<sup>Optional</sup> <a name="openai_compliance_codex_security_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceCodexSecurityLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_security_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_security_logs}

---

###### `openai_compliance_conversation_messages`<sup>Optional</sup> <a name="openai_compliance_conversation_messages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.openaiComplianceConversationMessages"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_conversation_messages | IntegrationOpenaiComplianceAccount#openai_compliance_conversation_messages}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings"></a>

```python
def put_settings(
  openai_compliance_workspace_id: str
) -> None
```

###### `openai_compliance_workspace_id`<sup>Required</sup> <a name="openai_compliance_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings.parameter.openaiComplianceWorkspaceId"></a>

- *Type:* str

ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings.

Use the workspace ID, not the organization ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_workspace_id | IntegrationOpenaiComplianceAccount#openai_compliance_workspace_id}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationOpenaiComplianceAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationOpenaiComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication"></a>

```python
authentication: IntegrationOpenaiComplianceAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiComplianceAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings"></a>

```python
settings: IntegrationOpenaiComplianceAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationOpenaiComplianceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationOpenaiComplianceAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationOpenaiComplianceAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiComplianceAccountAuthentication <a name="IntegrationOpenaiComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication(
  open_ai_compliance_integration_account_bearer_token_auth: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth">open_ai_compliance_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `open_ai_compliance_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_compliance_integration_account_bearer_token_auth: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#open_ai_compliance_integration_account_bearer_token_auth | IntegrationOpenaiComplianceAccount#open_ai_compliance_integration_account_bearer_token_auth}

---

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#auth_type | IntegrationOpenaiComplianceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token | IntegrationOpenaiComplianceAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo | IntegrationOpenaiComplianceAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo_version | IntegrationOpenaiComplianceAccount#token_wo_version}

---

### IntegrationOpenaiComplianceAccountConfig <a name="IntegrationOpenaiComplianceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiComplianceAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiComplianceAccountSettings,
  dataflows: IntegrationOpenaiComplianceAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | Authentication configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | Settings configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication"></a>

```python
authentication: IntegrationOpenaiComplianceAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

Authentication configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication | IntegrationOpenaiComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name | IntegrationOpenaiComplianceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings"></a>

```python
settings: IntegrationOpenaiComplianceAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

Settings configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings | IntegrationOpenaiComplianceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiComplianceAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows | IntegrationOpenaiComplianceAccount#dataflows}

---

### IntegrationOpenaiComplianceAccountDataflows <a name="IntegrationOpenaiComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows(
  openai_compliance_agent_console: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole = None,
  openai_compliance_app_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs = None,
  openai_compliance_app_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs = None,
  openai_compliance_audit_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs = None,
  openai_compliance_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs = None,
  openai_compliance_codex_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs = None,
  openai_compliance_codex_security_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs = None,
  openai_compliance_conversation_messages: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole">openai_compliance_agent_console</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | ChatGPT conversation messages, shown in Agent Console. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs">openai_compliance_app_auth_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs">openai_compliance_app_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs">openai_compliance_audit_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs">openai_compliance_auth_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs">openai_compliance_codex_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs">openai_compliance_codex_security_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages">openai_compliance_conversation_messages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data. |

---

##### `openai_compliance_agent_console`<sup>Optional</sup> <a name="openai_compliance_agent_console" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole"></a>

```python
openai_compliance_agent_console: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

ChatGPT conversation messages, shown in Agent Console.

Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_agent_console | IntegrationOpenaiComplianceAccount#openai_compliance_agent_console}

---

##### `openai_compliance_app_auth_logs`<sup>Optional</sup> <a name="openai_compliance_app_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs"></a>

```python
openai_compliance_app_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_auth_logs}

---

##### `openai_compliance_app_logs`<sup>Optional</sup> <a name="openai_compliance_app_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs"></a>

```python
openai_compliance_app_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_logs}

---

##### `openai_compliance_audit_logs`<sup>Optional</sup> <a name="openai_compliance_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs"></a>

```python
openai_compliance_audit_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_audit_logs | IntegrationOpenaiComplianceAccount#openai_compliance_audit_logs}

---

##### `openai_compliance_auth_logs`<sup>Optional</sup> <a name="openai_compliance_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs"></a>

```python
openai_compliance_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_auth_logs}

---

##### `openai_compliance_codex_logs`<sup>Optional</sup> <a name="openai_compliance_codex_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs"></a>

```python
openai_compliance_codex_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_logs}

---

##### `openai_compliance_codex_security_logs`<sup>Optional</sup> <a name="openai_compliance_codex_security_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs"></a>

```python
openai_compliance_codex_security_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_security_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_security_logs}

---

##### `openai_compliance_conversation_messages`<sup>Optional</sup> <a name="openai_compliance_conversation_messages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages"></a>

```python
openai_compliance_conversation_messages: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_conversation_messages | IntegrationOpenaiComplianceAccount#openai_compliance_conversation_messages}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus()
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus()
```


### IntegrationOpenaiComplianceAccountSettings <a name="IntegrationOpenaiComplianceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings(
  openai_compliance_workspace_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId">openai_compliance_workspace_id</a></code> | <code>str</code> | ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. |

---

##### `openai_compliance_workspace_id`<sup>Required</sup> <a name="openai_compliance_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId"></a>

```python
openai_compliance_workspace_id: str
```

- *Type:* str

ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings.

Use the workspace ID, not the organization ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_workspace_id | IntegrationOpenaiComplianceAccount#openai_compliance_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiComplianceAccountAuthenticationOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth">put_open_ai_compliance_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth">reset_open_ai_compliance_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_open_ai_compliance_integration_account_bearer_token_auth` <a name="put_open_ai_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```python
def put_open_ai_compliance_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#auth_type | IntegrationOpenaiComplianceAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token | IntegrationOpenaiComplianceAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo | IntegrationOpenaiComplianceAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo_version | IntegrationOpenaiComplianceAccount#token_wo_version}

---

##### `reset_open_ai_compliance_integration_account_bearer_token_auth` <a name="reset_open_ai_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```python
def reset_open_ai_compliance_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth">open_ai_compliance_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput">open_ai_compliance_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `open_ai_compliance_integration_account_bearer_token_auth`<sup>Required</sup> <a name="open_ai_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_compliance_integration_account_bearer_token_auth: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `open_ai_compliance_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="open_ai_compliance_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput"></a>

```python
open_ai_compliance_integration_account_bearer_token_auth_input: IResolvable | IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiComplianceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole">put_openai_compliance_agent_console</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs">put_openai_compliance_app_auth_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs">put_openai_compliance_app_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs">put_openai_compliance_audit_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs">put_openai_compliance_auth_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs">put_openai_compliance_codex_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs">put_openai_compliance_codex_security_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages">put_openai_compliance_conversation_messages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole">reset_openai_compliance_agent_console</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs">reset_openai_compliance_app_auth_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs">reset_openai_compliance_app_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs">reset_openai_compliance_audit_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs">reset_openai_compliance_auth_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs">reset_openai_compliance_codex_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs">reset_openai_compliance_codex_security_logs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages">reset_openai_compliance_conversation_messages</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_openai_compliance_agent_console` <a name="put_openai_compliance_agent_console" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole"></a>

```python
def put_openai_compliance_agent_console(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_app_auth_logs` <a name="put_openai_compliance_app_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs"></a>

```python
def put_openai_compliance_app_auth_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_app_logs` <a name="put_openai_compliance_app_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs"></a>

```python
def put_openai_compliance_app_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_audit_logs` <a name="put_openai_compliance_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs"></a>

```python
def put_openai_compliance_audit_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_auth_logs` <a name="put_openai_compliance_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs"></a>

```python
def put_openai_compliance_auth_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_codex_logs` <a name="put_openai_compliance_codex_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs"></a>

```python
def put_openai_compliance_codex_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_codex_security_logs` <a name="put_openai_compliance_codex_security_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs"></a>

```python
def put_openai_compliance_codex_security_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `put_openai_compliance_conversation_messages` <a name="put_openai_compliance_conversation_messages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages"></a>

```python
def put_openai_compliance_conversation_messages(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

##### `reset_openai_compliance_agent_console` <a name="reset_openai_compliance_agent_console" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole"></a>

```python
def reset_openai_compliance_agent_console() -> None
```

##### `reset_openai_compliance_app_auth_logs` <a name="reset_openai_compliance_app_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs"></a>

```python
def reset_openai_compliance_app_auth_logs() -> None
```

##### `reset_openai_compliance_app_logs` <a name="reset_openai_compliance_app_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs"></a>

```python
def reset_openai_compliance_app_logs() -> None
```

##### `reset_openai_compliance_audit_logs` <a name="reset_openai_compliance_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs"></a>

```python
def reset_openai_compliance_audit_logs() -> None
```

##### `reset_openai_compliance_auth_logs` <a name="reset_openai_compliance_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs"></a>

```python
def reset_openai_compliance_auth_logs() -> None
```

##### `reset_openai_compliance_codex_logs` <a name="reset_openai_compliance_codex_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs"></a>

```python
def reset_openai_compliance_codex_logs() -> None
```

##### `reset_openai_compliance_codex_security_logs` <a name="reset_openai_compliance_codex_security_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs"></a>

```python
def reset_openai_compliance_codex_security_logs() -> None
```

##### `reset_openai_compliance_conversation_messages` <a name="reset_openai_compliance_conversation_messages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages"></a>

```python
def reset_openai_compliance_conversation_messages() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole">openai_compliance_agent_console</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs">openai_compliance_app_auth_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs">openai_compliance_app_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs">openai_compliance_audit_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs">openai_compliance_auth_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs">openai_compliance_codex_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs">openai_compliance_codex_security_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages">openai_compliance_conversation_messages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput">openai_compliance_agent_console_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput">openai_compliance_app_auth_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput">openai_compliance_app_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput">openai_compliance_audit_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput">openai_compliance_auth_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput">openai_compliance_codex_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput">openai_compliance_codex_security_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput">openai_compliance_conversation_messages_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_compliance_agent_console`<sup>Required</sup> <a name="openai_compliance_agent_console" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole"></a>

```python
openai_compliance_agent_console: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_app_auth_logs`<sup>Required</sup> <a name="openai_compliance_app_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs"></a>

```python
openai_compliance_app_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_app_logs`<sup>Required</sup> <a name="openai_compliance_app_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs"></a>

```python
openai_compliance_app_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_audit_logs`<sup>Required</sup> <a name="openai_compliance_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs"></a>

```python
openai_compliance_audit_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_auth_logs`<sup>Required</sup> <a name="openai_compliance_auth_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs"></a>

```python
openai_compliance_auth_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_codex_logs`<sup>Required</sup> <a name="openai_compliance_codex_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs"></a>

```python
openai_compliance_codex_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_codex_security_logs`<sup>Required</sup> <a name="openai_compliance_codex_security_logs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs"></a>

```python
openai_compliance_codex_security_logs: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_conversation_messages`<sup>Required</sup> <a name="openai_compliance_conversation_messages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages"></a>

```python
openai_compliance_conversation_messages: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openai_compliance_agent_console_input`<sup>Optional</sup> <a name="openai_compliance_agent_console_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput"></a>

```python
openai_compliance_agent_console_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

---

##### `openai_compliance_app_auth_logs_input`<sup>Optional</sup> <a name="openai_compliance_app_auth_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput"></a>

```python
openai_compliance_app_auth_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

---

##### `openai_compliance_app_logs_input`<sup>Optional</sup> <a name="openai_compliance_app_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput"></a>

```python
openai_compliance_app_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---

##### `openai_compliance_audit_logs_input`<sup>Optional</sup> <a name="openai_compliance_audit_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput"></a>

```python
openai_compliance_audit_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

---

##### `openai_compliance_auth_logs_input`<sup>Optional</sup> <a name="openai_compliance_auth_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput"></a>

```python
openai_compliance_auth_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

---

##### `openai_compliance_codex_logs_input`<sup>Optional</sup> <a name="openai_compliance_codex_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput"></a>

```python
openai_compliance_codex_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

---

##### `openai_compliance_codex_security_logs_input`<sup>Optional</sup> <a name="openai_compliance_codex_security_logs_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput"></a>

```python
openai_compliance_codex_security_logs_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

---

##### `openai_compliance_conversation_messages_input`<sup>Optional</sup> <a name="openai_compliance_conversation_messages_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput"></a>

```python
openai_compliance_conversation_messages_input: IResolvable | IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiComplianceAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---


### IntegrationOpenaiComplianceAccountSettingsOutputReference <a name="IntegrationOpenaiComplianceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_compliance_account

integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput">openai_compliance_workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId">openai_compliance_workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_compliance_workspace_id_input`<sup>Optional</sup> <a name="openai_compliance_workspace_id_input" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput"></a>

```python
openai_compliance_workspace_id_input: str
```

- *Type:* str

---

##### `openai_compliance_workspace_id`<sup>Required</sup> <a name="openai_compliance_workspace_id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId"></a>

```python
openai_compliance_workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiComplianceAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---



