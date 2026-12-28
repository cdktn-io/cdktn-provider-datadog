# `integrationClaudeComplianceAccount` Submodule <a name="`integrationClaudeComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationClaudeComplianceAccount <a name="IntegrationClaudeComplianceAccount" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account | datadog_integration_claude_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationClaudeComplianceAccountAuthentication,
  name: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | Authentication configured on the Claude Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the Claude Compliance integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

Authentication configured on the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#authentication | IntegrationClaudeComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#name | IntegrationClaudeComplianceAccount#name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication">put_authentication</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication"></a>

```python
def put_authentication(
  claude_compliance_integration_account_bearer_token_auth: IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `claude_compliance_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="claude_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication.parameter.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#claude_compliance_integration_account_bearer_token_auth | IntegrationClaudeComplianceAccount#claude_compliance_integration_account_bearer_token_auth}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationClaudeComplianceAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationClaudeComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationClaudeComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication"></a>

```python
authentication: IntegrationClaudeComplianceAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows"></a>

```python
dataflows: IntegrationClaudeComplianceAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationClaudeComplianceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationClaudeComplianceAccountAuthentication <a name="IntegrationClaudeComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication(
  claude_compliance_integration_account_bearer_token_auth: IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth">claude_compliance_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `claude_compliance_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="claude_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```python
claude_compliance_integration_account_bearer_token_auth: IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#claude_compliance_integration_account_bearer_token_auth | IntegrationClaudeComplianceAccount#claude_compliance_integration_account_bearer_token_auth}

---

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#auth_type | IntegrationClaudeComplianceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token | IntegrationClaudeComplianceAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo | IntegrationClaudeComplianceAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo_version | IntegrationClaudeComplianceAccount#token_wo_version}

---

### IntegrationClaudeComplianceAccountConfig <a name="IntegrationClaudeComplianceAccountConfig" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationClaudeComplianceAccountAuthentication,
  name: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | Authentication configured on the Claude Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the Claude Compliance integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication"></a>

```python
authentication: IntegrationClaudeComplianceAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

Authentication configured on the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#authentication | IntegrationClaudeComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#name | IntegrationClaudeComplianceAccount#name}

---

### IntegrationClaudeComplianceAccountDataflows <a name="IntegrationClaudeComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows()
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs()
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus()
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationClaudeComplianceAccountAuthenticationOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth">put_claude_compliance_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth">reset_claude_compliance_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_claude_compliance_integration_account_bearer_token_auth` <a name="put_claude_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```python
def put_claude_compliance_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#auth_type | IntegrationClaudeComplianceAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token | IntegrationClaudeComplianceAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo | IntegrationClaudeComplianceAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo_version | IntegrationClaudeComplianceAccount#token_wo_version}

---

##### `reset_claude_compliance_integration_account_bearer_token_auth` <a name="reset_claude_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```python
def reset_claude_compliance_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth">claude_compliance_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput">claude_compliance_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `claude_compliance_integration_account_bearer_token_auth`<sup>Required</sup> <a name="claude_compliance_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```python
claude_compliance_integration_account_bearer_token_auth: IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `claude_compliance_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="claude_compliance_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput"></a>

```python
claude_compliance_integration_account_bearer_token_auth_input: IResolvable | IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationClaudeComplianceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status"></a>

```python
status: IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a>

---


### IntegrationClaudeComplianceAccountDataflowsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_claude_compliance_account

integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs">anthropic_compliance_logs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `anthropic_compliance_logs`<sup>Required</sup> <a name="anthropic_compliance_logs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs"></a>

```python
anthropic_compliance_logs: IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationClaudeComplianceAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a>

---



