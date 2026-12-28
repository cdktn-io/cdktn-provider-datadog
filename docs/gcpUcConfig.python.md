# `gcpUcConfig` Submodule <a name="`gcpUcConfig` Submodule" id="@cdktn/provider-datadog.gcpUcConfig"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### GcpUcConfig <a name="GcpUcConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config | datadog_gcp_uc_config}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfig(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  billing_account_id: str,
  bucket_name: str,
  export_dataset_name: str,
  export_project_name: str,
  service_account: str,
  cud_metadata_config: GcpUcConfigCudMetadataConfig = None,
  export_prefix: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.billingAccountId">billing_account_id</a></code> | <code>str</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.bucketName">bucket_name</a></code> | <code>str</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportDatasetName">export_dataset_name</a></code> | <code>str</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportProjectName">export_project_name</a></code> | <code>str</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.serviceAccount">service_account</a></code> | <code>str</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.cudMetadataConfig">cud_metadata_config</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportPrefix">export_prefix</a></code> | <code>str</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `billing_account_id`<sup>Required</sup> <a name="billing_account_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.billingAccountId"></a>

- *Type:* str

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `bucket_name`<sup>Required</sup> <a name="bucket_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.bucketName"></a>

- *Type:* str

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `export_dataset_name`<sup>Required</sup> <a name="export_dataset_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportDatasetName"></a>

- *Type:* str

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `export_project_name`<sup>Required</sup> <a name="export_project_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportProjectName"></a>

- *Type:* str

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `service_account`<sup>Required</sup> <a name="service_account" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.serviceAccount"></a>

- *Type:* str

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `cud_metadata_config`<sup>Optional</sup> <a name="cud_metadata_config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.cudMetadataConfig"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `export_prefix`<sup>Optional</sup> <a name="export_prefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportPrefix"></a>

- *Type:* str

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig">put_cud_metadata_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig">reset_cud_metadata_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix">reset_export_prefix</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_cud_metadata_config` <a name="put_cud_metadata_config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig"></a>

```python
def put_cud_metadata_config(
  dataset_id: str,
  project_id: str,
  table_id: str
) -> None
```

###### `dataset_id`<sup>Required</sup> <a name="dataset_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.datasetId"></a>

- *Type:* str

The BigQuery dataset ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id | GcpUcConfig#dataset_id}

---

###### `project_id`<sup>Required</sup> <a name="project_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.projectId"></a>

- *Type:* str

The Google Cloud project ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id | GcpUcConfig#project_id}

---

###### `table_id`<sup>Required</sup> <a name="table_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.tableId"></a>

- *Type:* str

The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id | GcpUcConfig#table_id}

---

##### `reset_cud_metadata_config` <a name="reset_cud_metadata_config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig"></a>

```python
def reset_cud_metadata_config() -> None
```

##### `reset_export_prefix` <a name="reset_export_prefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix"></a>

```python
def reset_export_prefix() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfig.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfig.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfig.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfig.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the GcpUcConfig to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing GcpUcConfig that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the GcpUcConfig to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig">cud_metadata_config</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes">cud_metadata_error_codes</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState">cud_metadata_state</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt">cud_metadata_status_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset">dataset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages">error_messages</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months">months</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt">status_updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput">billing_account_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput">bucket_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput">cud_metadata_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput">export_dataset_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput">export_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput">export_project_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput">service_account_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId">billing_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName">bucket_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName">export_dataset_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix">export_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName">export_project_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount">service_account</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `cud_metadata_config`<sup>Required</sup> <a name="cud_metadata_config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig"></a>

```python
cud_metadata_config: GcpUcConfigCudMetadataConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a>

---

##### `cud_metadata_error_codes`<sup>Required</sup> <a name="cud_metadata_error_codes" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes"></a>

```python
cud_metadata_error_codes: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `cud_metadata_state`<sup>Required</sup> <a name="cud_metadata_state" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState"></a>

```python
cud_metadata_state: str
```

- *Type:* str

---

##### `cud_metadata_status_updated_at`<sup>Required</sup> <a name="cud_metadata_status_updated_at" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt"></a>

```python
cud_metadata_status_updated_at: str
```

- *Type:* str

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset"></a>

```python
dataset: str
```

- *Type:* str

---

##### `error_messages`<sup>Required</sup> <a name="error_messages" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages"></a>

```python
error_messages: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `months`<sup>Required</sup> <a name="months" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months"></a>

```python
months: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `status_updated_at`<sup>Required</sup> <a name="status_updated_at" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt"></a>

```python
status_updated_at: str
```

- *Type:* str

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `billing_account_id_input`<sup>Optional</sup> <a name="billing_account_id_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput"></a>

```python
billing_account_id_input: str
```

- *Type:* str

---

##### `bucket_name_input`<sup>Optional</sup> <a name="bucket_name_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput"></a>

```python
bucket_name_input: str
```

- *Type:* str

---

##### `cud_metadata_config_input`<sup>Optional</sup> <a name="cud_metadata_config_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput"></a>

```python
cud_metadata_config_input: IResolvable | GcpUcConfigCudMetadataConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `export_dataset_name_input`<sup>Optional</sup> <a name="export_dataset_name_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput"></a>

```python
export_dataset_name_input: str
```

- *Type:* str

---

##### `export_prefix_input`<sup>Optional</sup> <a name="export_prefix_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput"></a>

```python
export_prefix_input: str
```

- *Type:* str

---

##### `export_project_name_input`<sup>Optional</sup> <a name="export_project_name_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput"></a>

```python
export_project_name_input: str
```

- *Type:* str

---

##### `service_account_input`<sup>Optional</sup> <a name="service_account_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput"></a>

```python
service_account_input: str
```

- *Type:* str

---

##### `billing_account_id`<sup>Required</sup> <a name="billing_account_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId"></a>

```python
billing_account_id: str
```

- *Type:* str

---

##### `bucket_name`<sup>Required</sup> <a name="bucket_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName"></a>

```python
bucket_name: str
```

- *Type:* str

---

##### `export_dataset_name`<sup>Required</sup> <a name="export_dataset_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName"></a>

```python
export_dataset_name: str
```

- *Type:* str

---

##### `export_prefix`<sup>Required</sup> <a name="export_prefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix"></a>

```python
export_prefix: str
```

- *Type:* str

---

##### `export_project_name`<sup>Required</sup> <a name="export_project_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName"></a>

```python
export_project_name: str
```

- *Type:* str

---

##### `service_account`<sup>Required</sup> <a name="service_account" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount"></a>

```python
service_account: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### GcpUcConfigConfig <a name="GcpUcConfigConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.Initializer"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfigConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  billing_account_id: str,
  bucket_name: str,
  export_dataset_name: str,
  export_project_name: str,
  service_account: str,
  cud_metadata_config: GcpUcConfigCudMetadataConfig = None,
  export_prefix: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId">billing_account_id</a></code> | <code>str</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName">bucket_name</a></code> | <code>str</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName">export_dataset_name</a></code> | <code>str</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName">export_project_name</a></code> | <code>str</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount">service_account</a></code> | <code>str</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig">cud_metadata_config</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix">export_prefix</a></code> | <code>str</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `billing_account_id`<sup>Required</sup> <a name="billing_account_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId"></a>

```python
billing_account_id: str
```

- *Type:* str

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `bucket_name`<sup>Required</sup> <a name="bucket_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName"></a>

```python
bucket_name: str
```

- *Type:* str

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `export_dataset_name`<sup>Required</sup> <a name="export_dataset_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName"></a>

```python
export_dataset_name: str
```

- *Type:* str

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `export_project_name`<sup>Required</sup> <a name="export_project_name" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName"></a>

```python
export_project_name: str
```

- *Type:* str

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `service_account`<sup>Required</sup> <a name="service_account" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount"></a>

```python
service_account: str
```

- *Type:* str

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `cud_metadata_config`<sup>Optional</sup> <a name="cud_metadata_config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig"></a>

```python
cud_metadata_config: GcpUcConfigCudMetadataConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `export_prefix`<sup>Optional</sup> <a name="export_prefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix"></a>

```python
export_prefix: str
```

- *Type:* str

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

### GcpUcConfigCudMetadataConfig <a name="GcpUcConfigCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.Initializer"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfigCudMetadataConfig(
  dataset_id: str,
  project_id: str,
  table_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId">dataset_id</a></code> | <code>str</code> | The BigQuery dataset ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId">project_id</a></code> | <code>str</code> | The Google Cloud project ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId">table_id</a></code> | <code>str</code> | The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`. |

---

##### `dataset_id`<sup>Required</sup> <a name="dataset_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId"></a>

```python
dataset_id: str
```

- *Type:* str

The BigQuery dataset ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id | GcpUcConfig#dataset_id}

---

##### `project_id`<sup>Required</sup> <a name="project_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId"></a>

```python
project_id: str
```

- *Type:* str

The Google Cloud project ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id | GcpUcConfig#project_id}

---

##### `table_id`<sup>Required</sup> <a name="table_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId"></a>

```python
table_id: str
```

- *Type:* str

The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id | GcpUcConfig#table_id}

---

## Classes <a name="Classes" id="Classes"></a>

### GcpUcConfigCudMetadataConfigOutputReference <a name="GcpUcConfigCudMetadataConfigOutputReference" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import gcp_uc_config

gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput">dataset_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput">project_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput">table_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId">dataset_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId">project_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId">table_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `dataset_id_input`<sup>Optional</sup> <a name="dataset_id_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput"></a>

```python
dataset_id_input: str
```

- *Type:* str

---

##### `project_id_input`<sup>Optional</sup> <a name="project_id_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput"></a>

```python
project_id_input: str
```

- *Type:* str

---

##### `table_id_input`<sup>Optional</sup> <a name="table_id_input" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput"></a>

```python
table_id_input: str
```

- *Type:* str

---

##### `dataset_id`<sup>Required</sup> <a name="dataset_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId"></a>

```python
dataset_id: str
```

- *Type:* str

---

##### `project_id`<sup>Required</sup> <a name="project_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId"></a>

```python
project_id: str
```

- *Type:* str

---

##### `table_id`<sup>Required</sup> <a name="table_id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId"></a>

```python
table_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | GcpUcConfigCudMetadataConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---



