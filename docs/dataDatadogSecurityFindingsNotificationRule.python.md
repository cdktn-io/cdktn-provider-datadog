# `dataDatadogSecurityFindingsNotificationRule` Submodule <a name="`dataDatadogSecurityFindingsNotificationRule` Submodule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogSecurityFindingsNotificationRule <a name="DataDatadogSecurityFindingsNotificationRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule | datadog_security_findings_notification_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  id: str = None,
  name: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The ID of the security findings notification rule. Exactly one of `id` and `name` must be set. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the notification rule. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* str

The ID of the security findings notification rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#id | DataDatadogSecurityFindingsNotificationRule#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.name"></a>

- *Type:* str

The name of the notification rule.

Rule names are unique, so a lookup by name returns exactly one rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#name | DataDatadogSecurityFindingsNotificationRule#name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName">reset_name</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_id` <a name="reset_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName"></a>

```python
def reset_name() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatadogSecurityFindingsNotificationRule to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatadogSecurityFindingsNotificationRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogSecurityFindingsNotificationRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt">created_at</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy">created_by</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt">modified_at</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy">modified_by</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation"></a>

```python
aggregation: DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt"></a>

```python
created_at: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `created_by`<sup>Required</sup> <a name="created_by" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy"></a>

```python
created_by: DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled"></a>

```python
enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `modified_at`<sup>Required</sup> <a name="modified_at" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt"></a>

```python
modified_at: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `modified_by`<sup>Required</sup> <a name="modified_by" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy"></a>

```python
modified_by: DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing"></a>

```python
routing: DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a>

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule"></a>

```python
rule: DataDatadogSecurityFindingsNotificationRuleRuleOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregation <a name="DataDatadogSecurityFindingsNotificationRuleAggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation()
```


### DataDatadogSecurityFindingsNotificationRuleConfig <a name="DataDatadogSecurityFindingsNotificationRuleConfig" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  id: str = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id">id</a></code> | <code>str</code> | The ID of the security findings notification rule. Exactly one of `id` and `name` must be set. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name">name</a></code> | <code>str</code> | The name of the notification rule. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id"></a>

```python
id: str
```

- *Type:* str

The ID of the security findings notification rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#id | DataDatadogSecurityFindingsNotificationRule#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the notification rule.

Rule names are unique, so a lookup by name returns exactly one rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#name | DataDatadogSecurityFindingsNotificationRule#name}

---

### DataDatadogSecurityFindingsNotificationRuleCreatedBy <a name="DataDatadogSecurityFindingsNotificationRuleCreatedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy()
```


### DataDatadogSecurityFindingsNotificationRuleModifiedBy <a name="DataDatadogSecurityFindingsNotificationRuleModifiedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy()
```


### DataDatadogSecurityFindingsNotificationRuleRouting <a name="DataDatadogSecurityFindingsNotificationRuleRouting" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting()
```


### DataDatadogSecurityFindingsNotificationRuleRule <a name="DataDatadogSecurityFindingsNotificationRuleRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule()
```


## Classes <a name="Classes" id="Classes"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window">window</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window"></a>

```python
window: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogSecurityFindingsNotificationRuleAggregation
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a>

---


### DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogSecurityFindingsNotificationRuleCreatedBy
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a>

---


### DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback">fallback</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets">targets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `fallback`<sup>Required</sup> <a name="fallback" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback"></a>

```python
fallback: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets"></a>

```python
targets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogSecurityFindingsNotificationRuleRouting
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a>

---


### DataDatadogSecurityFindingsNotificationRuleRuleOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRuleOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import data_datadog_security_findings_notification_rule

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes">finding_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `finding_types`<sup>Required</sup> <a name="finding_types" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes"></a>

```python
finding_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue"></a>

```python
internal_value: DataDatadogSecurityFindingsNotificationRuleRule
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a>

---



