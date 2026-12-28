# `dataDatadogIntegrationSlackChannels` Submodule <a name="`dataDatadogIntegrationSlackChannels` Submodule" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogIntegrationSlackChannels <a name="DataDatadogIntegrationSlackChannels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels | datadog_integration_slack_channels}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  account_name: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.accountName">account_name</a></code> | <code>str</code> | Slack account name. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `account_name`<sup>Required</sup> <a name="account_name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.accountName"></a>

- *Type:* str

Slack account name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels#account_name | DataDatadogIntegrationSlackChannels#account_name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatadogIntegrationSlackChannels resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatadogIntegrationSlackChannels resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatadogIntegrationSlackChannels to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatadogIntegrationSlackChannels that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogIntegrationSlackChannels to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.channels">channels</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList">DataDatadogIntegrationSlackChannelsChannelsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountNameInput">account_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountName">account_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `channels`<sup>Required</sup> <a name="channels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.channels"></a>

```python
channels: DataDatadogIntegrationSlackChannelsChannelsList
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList">DataDatadogIntegrationSlackChannelsChannelsList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `account_name_input`<sup>Optional</sup> <a name="account_name_input" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountNameInput"></a>

```python
account_name_input: str
```

- *Type:* str

---

##### `account_name`<sup>Required</sup> <a name="account_name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountName"></a>

```python
account_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogIntegrationSlackChannelsChannels <a name="DataDatadogIntegrationSlackChannelsChannels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels()
```


### DataDatadogIntegrationSlackChannelsChannelsDisplay <a name="DataDatadogIntegrationSlackChannelsChannelsDisplay" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay()
```


### DataDatadogIntegrationSlackChannelsConfig <a name="DataDatadogIntegrationSlackChannelsConfig" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  account_name: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.accountName">account_name</a></code> | <code>str</code> | Slack account name. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `account_name`<sup>Required</sup> <a name="account_name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.accountName"></a>

```python
account_name: str
```

- *Type:* str

Slack account name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels#account_name | DataDatadogIntegrationSlackChannels#account_name}

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference <a name="DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.message">message</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.muteButtons">mute_buttons</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.notified">notified</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.snapshot">snapshot</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.tags">tags</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay">DataDatadogIntegrationSlackChannelsChannelsDisplay</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.message"></a>

```python
message: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `mute_buttons`<sup>Required</sup> <a name="mute_buttons" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.muteButtons"></a>

```python
mute_buttons: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `notified`<sup>Required</sup> <a name="notified" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.notified"></a>

```python
notified: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `snapshot`<sup>Required</sup> <a name="snapshot" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.snapshot"></a>

```python
snapshot: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.tags"></a>

```python
tags: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogIntegrationSlackChannelsChannelsDisplay
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay">DataDatadogIntegrationSlackChannelsChannelsDisplay</a>

---


### DataDatadogIntegrationSlackChannelsChannelsList <a name="DataDatadogIntegrationSlackChannelsChannelsList" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatadogIntegrationSlackChannelsChannelsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataDatadogIntegrationSlackChannelsChannelsOutputReference <a name="DataDatadogIntegrationSlackChannelsChannelsOutputReference" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_integration_slack_channels

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.display">display</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference">DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels">DataDatadogIntegrationSlackChannelsChannels</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display`<sup>Required</sup> <a name="display" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.display"></a>

```python
display: DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference">DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogIntegrationSlackChannelsChannels
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels">DataDatadogIntegrationSlackChannelsChannels</a>

---



