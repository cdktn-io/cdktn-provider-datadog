# `integrationOpenaiAuditLogsAccount` Submodule <a name="`integrationOpenaiAuditLogsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiAuditLogsAccount <a name="IntegrationOpenaiAuditLogsAccount" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account | datadog_integration_openai_audit_logs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiAuditLogsAccountAuthentication,
  dataflows: IntegrationOpenaiAuditLogsAccountDataflows,
  name: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | Authentication configured on the OpenAI Audit Logs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Audit Logs integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

Authentication configured on the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#authentication | IntegrationOpenaiAuditLogsAccount#authentication}

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#dataflows | IntegrationOpenaiAuditLogsAccount#dataflows}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#name | IntegrationOpenaiAuditLogsAccount#name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows">put_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication"></a>

```python
def put_authentication(
  open_ai_audit_logs_integration_account_bearer_token_auth: IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `open_ai_audit_logs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_audit_logs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication.parameter.openAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#open_ai_audit_logs_integration_account_bearer_token_auth | IntegrationOpenaiAuditLogsAccount#open_ai_audit_logs_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows"></a>

```python
def put_dataflows(
  openai_audit_logs: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs
) -> None
```

###### `openai_audit_logs`<sup>Required</sup> <a name="openai_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows.parameter.openaiAuditLogs"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes.

Use them to investigate administrative activity in [Log Management](https://docs.datadoghq.com/logs/) and build detections in [Cloud SIEM](https://docs.datadoghq.com/security/cloud_siem/). Requires audit logging to be enabled in the OpenAI organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#openai_audit_logs | IntegrationOpenaiAuditLogsAccount#openai_audit_logs}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationOpenaiAuditLogsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationOpenaiAuditLogsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationOpenaiAuditLogsAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationOpenaiAuditLogsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiAuditLogsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authentication"></a>

```python
authentication: IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiAuditLogsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationOpenaiAuditLogsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationOpenaiAuditLogsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiAuditLogsAccountAuthentication <a name="IntegrationOpenaiAuditLogsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication(
  open_ai_audit_logs_integration_account_bearer_token_auth: IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.property.openAiAuditLogsIntegrationAccountBearerTokenAuth">open_ai_audit_logs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `open_ai_audit_logs_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_audit_logs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.property.openAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_audit_logs_integration_account_bearer_token_auth: IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#open_ai_audit_logs_integration_account_bearer_token_auth | IntegrationOpenaiAuditLogsAccount#open_ai_audit_logs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#auth_type | IntegrationOpenaiAuditLogsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token | IntegrationOpenaiAuditLogsAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo | IntegrationOpenaiAuditLogsAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo_version | IntegrationOpenaiAuditLogsAccount#token_wo_version}

---

### IntegrationOpenaiAuditLogsAccountConfig <a name="IntegrationOpenaiAuditLogsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiAuditLogsAccountAuthentication,
  dataflows: IntegrationOpenaiAuditLogsAccountDataflows,
  name: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | Authentication configured on the OpenAI Audit Logs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Audit Logs integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.authentication"></a>

```python
authentication: IntegrationOpenaiAuditLogsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

Authentication configured on the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#authentication | IntegrationOpenaiAuditLogsAccount#authentication}

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiAuditLogsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#dataflows | IntegrationOpenaiAuditLogsAccount#dataflows}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#name | IntegrationOpenaiAuditLogsAccount#name}

---

### IntegrationOpenaiAuditLogsAccountDataflows <a name="IntegrationOpenaiAuditLogsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows(
  openai_audit_logs: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.property.openaiAuditLogs">openai_audit_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes. |

---

##### `openai_audit_logs`<sup>Required</sup> <a name="openai_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.property.openaiAuditLogs"></a>

```python
openai_audit_logs: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes.

Use them to investigate administrative activity in [Log Management](https://docs.datadoghq.com/logs/) and build detections in [Cloud SIEM](https://docs.datadoghq.com/security/cloud_siem/). Requires audit logging to be enabled in the OpenAI organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#openai_audit_logs | IntegrationOpenaiAuditLogsAccount#openai_audit_logs}

---

### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs(
  enabled: bool | IResolvable
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#enabled | IntegrationOpenaiAuditLogsAccount#enabled}

---

### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus()
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth">put_open_ai_audit_logs_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resetOpenAiAuditLogsIntegrationAccountBearerTokenAuth">reset_open_ai_audit_logs_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_open_ai_audit_logs_integration_account_bearer_token_auth` <a name="put_open_ai_audit_logs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```python
def put_open_ai_audit_logs_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#auth_type | IntegrationOpenaiAuditLogsAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token | IntegrationOpenaiAuditLogsAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo | IntegrationOpenaiAuditLogsAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo_version | IntegrationOpenaiAuditLogsAccount#token_wo_version}

---

##### `reset_open_ai_audit_logs_integration_account_bearer_token_auth` <a name="reset_open_ai_audit_logs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resetOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```python
def reset_open_ai_audit_logs_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuth">open_ai_audit_logs_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuthInput">open_ai_audit_logs_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `open_ai_audit_logs_integration_account_bearer_token_auth`<sup>Required</sup> <a name="open_ai_audit_logs_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_audit_logs_integration_account_bearer_token_auth: IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `open_ai_audit_logs_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="open_ai_audit_logs_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuthInput"></a>

```python
open_ai_audit_logs_integration_account_bearer_token_auth_input: IResolvable | IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiAuditLogsAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_audit_logs_account

integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs">put_openai_audit_logs</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_openai_audit_logs` <a name="put_openai_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs"></a>

```python
def put_openai_audit_logs(
  enabled: bool | IResolvable
) -> None
```

###### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#enabled | IntegrationOpenaiAuditLogsAccount#enabled}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogs">openai_audit_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogsInput">openai_audit_logs_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_audit_logs`<sup>Required</sup> <a name="openai_audit_logs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogs"></a>

```python
openai_audit_logs: IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference</a>

---

##### `openai_audit_logs_input`<sup>Optional</sup> <a name="openai_audit_logs_input" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogsInput"></a>

```python
openai_audit_logs_input: IResolvable | IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiAuditLogsAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

---



