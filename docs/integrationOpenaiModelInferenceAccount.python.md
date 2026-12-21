# `integrationOpenaiModelInferenceAccount` Submodule <a name="`integrationOpenaiModelInferenceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiModelInferenceAccount <a name="IntegrationOpenaiModelInferenceAccount" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiModelInferenceAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiModelInferenceAccountSettings,
  dataflows: IntegrationOpenaiModelInferenceAccountDataflows = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.name"></a>

- *Type:* str

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication">put_authentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows">put_dataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings">put_settings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows">reset_dataflows</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_authentication` <a name="put_authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication"></a>

```python
def put_authentication(
  open_ai_model_inference_integration_account_bearer_token_auth: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth = None
) -> None
```

###### `open_ai_model_inference_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_model_inference_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication.parameter.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}

---

##### `put_dataflows` <a name="put_dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows"></a>

```python
def put_dataflows(
  openai_llm_completions: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions = None,
  openai_project_cloud_cost_data: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData = None
) -> None
```

###### `openai_llm_completions`<sup>Optional</sup> <a name="openai_llm_completions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows.parameter.openaiLlmCompletions"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}

---

###### `openai_project_cloud_cost_data`<sup>Optional</sup> <a name="openai_project_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows.parameter.openaiProjectCloudCostData"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}

---

##### `put_settings` <a name="put_settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings"></a>

```python
def put_settings(
  custom_tags: str = None
) -> None
```

###### `custom_tags`<sup>Optional</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings.parameter.customTags"></a>

- *Type:* str

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}

---

##### `reset_dataflows` <a name="reset_dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows"></a>

```python
def reset_dataflows() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the IntegrationOpenaiModelInferenceAccount to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing IntegrationOpenaiModelInferenceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiModelInferenceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput">authentication_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput">dataflows_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput">settings_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication"></a>

```python
authentication: IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiModelInferenceAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings"></a>

```python
settings: IntegrationOpenaiModelInferenceAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a>

---

##### `authentication_input`<sup>Optional</sup> <a name="authentication_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput"></a>

```python
authentication_input: IResolvable | IntegrationOpenaiModelInferenceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `dataflows_input`<sup>Optional</sup> <a name="dataflows_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput"></a>

```python
dataflows_input: IResolvable | IntegrationOpenaiModelInferenceAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `settings_input`<sup>Optional</sup> <a name="settings_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput"></a>

```python
settings_input: IResolvable | IntegrationOpenaiModelInferenceAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiModelInferenceAccountAuthentication <a name="IntegrationOpenaiModelInferenceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication(
  open_ai_model_inference_integration_account_bearer_token_auth: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">open_ai_model_inference_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `open_ai_model_inference_integration_account_bearer_token_auth`<sup>Optional</sup> <a name="open_ai_model_inference_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_model_inference_integration_account_bearer_token_auth: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}

---

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType">auth_type</a></code> | <code>str</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>str</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo">token_wo</a></code> | <code>str</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token"></a>

```python
token: str
```

- *Type:* str

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}

---

##### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```python
token_wo: str
```

- *Type:* str

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}

---

##### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}

---

### IntegrationOpenaiModelInferenceAccountConfig <a name="IntegrationOpenaiModelInferenceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  authentication: IntegrationOpenaiModelInferenceAccountAuthentication,
  name: str,
  settings: IntegrationOpenaiModelInferenceAccountSettings,
  dataflows: IntegrationOpenaiModelInferenceAccountDataflows = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name">name</a></code> | <code>str</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication"></a>

```python
authentication: IntegrationOpenaiModelInferenceAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings"></a>

```python
settings: IntegrationOpenaiModelInferenceAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows"></a>

```python
dataflows: IntegrationOpenaiModelInferenceAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

### IntegrationOpenaiModelInferenceAccountDataflows <a name="IntegrationOpenaiModelInferenceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows(
  openai_llm_completions: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions = None,
  openai_project_cloud_cost_data: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions">openai_llm_completions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/). |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData">openai_project_cloud_cost_data</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). |

---

##### `openai_llm_completions`<sup>Optional</sup> <a name="openai_llm_completions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions"></a>

```python
openai_llm_completions: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}

---

##### `openai_project_cloud_cost_data`<sup>Optional</sup> <a name="openai_project_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData"></a>

```python
openai_project_cloud_cost_data: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus()
```


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData(
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus()
```


### IntegrationOpenaiModelInferenceAccountSettings <a name="IntegrationOpenaiModelInferenceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings(
  custom_tags: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags">custom_tags</a></code> | <code>str</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `custom_tags`<sup>Optional</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags"></a>

```python
custom_tags: str
```

- *Type:* str

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">reset_auth_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">reset_token_wo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">reset_token_wo_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_auth_type` <a name="reset_auth_type" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```python
def reset_auth_type() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_wo` <a name="reset_token_wo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```python
def reset_token_wo() -> None
```

##### `reset_token_wo_version` <a name="reset_token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```python
def reset_token_wo_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">auth_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">token_wo_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">token_wo_version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType">auth_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">token_wo</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">token_wo_version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `auth_type_input`<sup>Optional</sup> <a name="auth_type_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```python
auth_type_input: str
```

- *Type:* str

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `token_wo_input`<sup>Optional</sup> <a name="token_wo_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```python
token_wo_input: str
```

- *Type:* str

---

##### `token_wo_version_input`<sup>Optional</sup> <a name="token_wo_version_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```python
token_wo_version_input: str
```

- *Type:* str

---

##### `auth_type`<sup>Required</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```python
auth_type: str
```

- *Type:* str

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### ~~`token_wo`~~<sup>Required</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```python
token_wo: str
```

- *Type:* str

---

##### `token_wo_version`<sup>Required</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```python
token_wo_version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth">put_open_ai_model_inference_integration_account_bearer_token_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth">reset_open_ai_model_inference_integration_account_bearer_token_auth</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_open_ai_model_inference_integration_account_bearer_token_auth` <a name="put_open_ai_model_inference_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```python
def put_open_ai_model_inference_integration_account_bearer_token_auth(
  auth_type: str = None,
  token: str = None,
  token_wo: str = None,
  token_wo_version: str = None
) -> None
```

###### `auth_type`<sup>Optional</sup> <a name="auth_type" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.authType"></a>

- *Type:* str

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}

---

###### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.token"></a>

- *Type:* str

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}

---

###### `token_wo`<sup>Optional</sup> <a name="token_wo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.tokenWo"></a>

- *Type:* str

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}

---

###### `token_wo_version`<sup>Optional</sup> <a name="token_wo_version" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.tokenWoVersion"></a>

- *Type:* str

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}

---

##### `reset_open_ai_model_inference_integration_account_bearer_token_auth` <a name="reset_open_ai_model_inference_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```python
def reset_open_ai_model_inference_integration_account_bearer_token_auth() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">open_ai_model_inference_integration_account_bearer_token_auth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput">open_ai_model_inference_integration_account_bearer_token_auth_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `open_ai_model_inference_integration_account_bearer_token_auth`<sup>Required</sup> <a name="open_ai_model_inference_integration_account_bearer_token_auth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```python
open_ai_model_inference_integration_account_bearer_token_auth: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `open_ai_model_inference_integration_account_bearer_token_auth_input`<sup>Optional</sup> <a name="open_ai_model_inference_integration_account_bearer_token_auth_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput"></a>

```python
open_ai_model_inference_integration_account_bearer_token_auth_input: IResolvable | IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountAuthentication
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status"></a>

```python
status: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status"></a>

```python
status: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health"></a>

```python
health: str
```

- *Type:* str

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message"></a>

```python
message: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue"></a>

```python
internal_value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions">put_openai_llm_completions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData">put_openai_project_cloud_cost_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions">reset_openai_llm_completions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData">reset_openai_project_cloud_cost_data</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_openai_llm_completions` <a name="put_openai_llm_completions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions"></a>

```python
def put_openai_llm_completions(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

##### `put_openai_project_cloud_cost_data` <a name="put_openai_project_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData"></a>

```python
def put_openai_project_cloud_cost_data(
  enabled: bool | IResolvable = None
) -> None
```

###### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

##### `reset_openai_llm_completions` <a name="reset_openai_llm_completions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions"></a>

```python
def reset_openai_llm_completions() -> None
```

##### `reset_openai_project_cloud_cost_data` <a name="reset_openai_project_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData"></a>

```python
def reset_openai_project_cloud_cost_data() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions">openai_llm_completions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData">openai_project_cloud_cost_data</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput">openai_llm_completions_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput">openai_project_cloud_cost_data_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `openai_llm_completions`<sup>Required</sup> <a name="openai_llm_completions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions"></a>

```python
openai_llm_completions: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a>

---

##### `openai_project_cloud_cost_data`<sup>Required</sup> <a name="openai_project_cloud_cost_data" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData"></a>

```python
openai_project_cloud_cost_data: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a>

---

##### `openai_llm_completions_input`<sup>Optional</sup> <a name="openai_llm_completions_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput"></a>

```python
openai_llm_completions_input: IResolvable | IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `openai_project_cloud_cost_data_input`<sup>Optional</sup> <a name="openai_project_cloud_cost_data_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput"></a>

```python
openai_project_cloud_cost_data_input: IResolvable | IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountDataflows
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---


### IntegrationOpenaiModelInferenceAccountSettingsOutputReference <a name="IntegrationOpenaiModelInferenceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import integration_openai_model_inference_account

integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags">reset_custom_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_custom_tags` <a name="reset_custom_tags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags"></a>

```python
def reset_custom_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput">custom_tags_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags">custom_tags</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `custom_tags_input`<sup>Optional</sup> <a name="custom_tags_input" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput"></a>

```python
custom_tags_input: str
```

- *Type:* str

---

##### `custom_tags`<sup>Required</sup> <a name="custom_tags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags"></a>

```python
custom_tags: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | IntegrationOpenaiModelInferenceAccountSettings
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---



