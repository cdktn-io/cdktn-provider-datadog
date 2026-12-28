# `gcpUcConfig` Submodule <a name="`gcpUcConfig` Submodule" id="@cdktn/provider-datadog.gcpUcConfig"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### GcpUcConfig <a name="GcpUcConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config | datadog_gcp_uc_config}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfig;

GcpUcConfig.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .billingAccountId(java.lang.String)
    .bucketName(java.lang.String)
    .exportDatasetName(java.lang.String)
    .exportProjectName(java.lang.String)
    .serviceAccount(java.lang.String)
//  .cudMetadataConfig(GcpUcConfigCudMetadataConfig)
//  .exportPrefix(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.billingAccountId">billingAccountId</a></code> | <code>java.lang.String</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.bucketName">bucketName</a></code> | <code>java.lang.String</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportDatasetName">exportDatasetName</a></code> | <code>java.lang.String</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportProjectName">exportProjectName</a></code> | <code>java.lang.String</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.serviceAccount">serviceAccount</a></code> | <code>java.lang.String</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.cudMetadataConfig">cudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportPrefix">exportPrefix</a></code> | <code>java.lang.String</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `billingAccountId`<sup>Required</sup> <a name="billingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.billingAccountId"></a>

- *Type:* java.lang.String

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.bucketName"></a>

- *Type:* java.lang.String

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `exportDatasetName`<sup>Required</sup> <a name="exportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportDatasetName"></a>

- *Type:* java.lang.String

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `exportProjectName`<sup>Required</sup> <a name="exportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportProjectName"></a>

- *Type:* java.lang.String

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.serviceAccount"></a>

- *Type:* java.lang.String

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `cudMetadataConfig`<sup>Optional</sup> <a name="cudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.cudMetadataConfig"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `exportPrefix`<sup>Optional</sup> <a name="exportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.exportPrefix"></a>

- *Type:* java.lang.String

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig">putCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig">resetCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix">resetExportPrefix</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putCudMetadataConfig` <a name="putCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig"></a>

```java
public void putCudMetadataConfig(GcpUcConfigCudMetadataConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `resetCudMetadataConfig` <a name="resetCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig"></a>

```java
public void resetCudMetadataConfig()
```

##### `resetExportPrefix` <a name="resetExportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix"></a>

```java
public void resetExportPrefix()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfig;

GcpUcConfig.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfig;

GcpUcConfig.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfig;

GcpUcConfig.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfig;

GcpUcConfig.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),GcpUcConfig.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the GcpUcConfig to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing GcpUcConfig that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the GcpUcConfig to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig">cudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes">cudMetadataErrorCodes</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState">cudMetadataState</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt">cudMetadataStatusUpdatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset">dataset</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages">errorMessages</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months">months</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt">statusUpdatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput">billingAccountIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput">bucketNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput">cudMetadataConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput">exportDatasetNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput">exportPrefixInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput">exportProjectNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput">serviceAccountInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId">billingAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName">bucketName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName">exportDatasetName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix">exportPrefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName">exportProjectName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount">serviceAccount</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `cudMetadataConfig`<sup>Required</sup> <a name="cudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig"></a>

```java
public GcpUcConfigCudMetadataConfigOutputReference getCudMetadataConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a>

---

##### `cudMetadataErrorCodes`<sup>Required</sup> <a name="cudMetadataErrorCodes" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes"></a>

```java
public java.util.List<java.lang.Number> getCudMetadataErrorCodes();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `cudMetadataState`<sup>Required</sup> <a name="cudMetadataState" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState"></a>

```java
public java.lang.String getCudMetadataState();
```

- *Type:* java.lang.String

---

##### `cudMetadataStatusUpdatedAt`<sup>Required</sup> <a name="cudMetadataStatusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt"></a>

```java
public java.lang.String getCudMetadataStatusUpdatedAt();
```

- *Type:* java.lang.String

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset"></a>

```java
public java.lang.String getDataset();
```

- *Type:* java.lang.String

---

##### `errorMessages`<sup>Required</sup> <a name="errorMessages" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages"></a>

```java
public java.util.List<java.lang.String> getErrorMessages();
```

- *Type:* java.util.List<java.lang.String>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `months`<sup>Required</sup> <a name="months" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months"></a>

```java
public java.lang.Number getMonths();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `statusUpdatedAt`<sup>Required</sup> <a name="statusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt"></a>

```java
public java.lang.String getStatusUpdatedAt();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `billingAccountIdInput`<sup>Optional</sup> <a name="billingAccountIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput"></a>

```java
public java.lang.String getBillingAccountIdInput();
```

- *Type:* java.lang.String

---

##### `bucketNameInput`<sup>Optional</sup> <a name="bucketNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput"></a>

```java
public java.lang.String getBucketNameInput();
```

- *Type:* java.lang.String

---

##### `cudMetadataConfigInput`<sup>Optional</sup> <a name="cudMetadataConfigInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput"></a>

```java
public IResolvable|GcpUcConfigCudMetadataConfig getCudMetadataConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `exportDatasetNameInput`<sup>Optional</sup> <a name="exportDatasetNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput"></a>

```java
public java.lang.String getExportDatasetNameInput();
```

- *Type:* java.lang.String

---

##### `exportPrefixInput`<sup>Optional</sup> <a name="exportPrefixInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput"></a>

```java
public java.lang.String getExportPrefixInput();
```

- *Type:* java.lang.String

---

##### `exportProjectNameInput`<sup>Optional</sup> <a name="exportProjectNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput"></a>

```java
public java.lang.String getExportProjectNameInput();
```

- *Type:* java.lang.String

---

##### `serviceAccountInput`<sup>Optional</sup> <a name="serviceAccountInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput"></a>

```java
public java.lang.String getServiceAccountInput();
```

- *Type:* java.lang.String

---

##### `billingAccountId`<sup>Required</sup> <a name="billingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId"></a>

```java
public java.lang.String getBillingAccountId();
```

- *Type:* java.lang.String

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName"></a>

```java
public java.lang.String getBucketName();
```

- *Type:* java.lang.String

---

##### `exportDatasetName`<sup>Required</sup> <a name="exportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName"></a>

```java
public java.lang.String getExportDatasetName();
```

- *Type:* java.lang.String

---

##### `exportPrefix`<sup>Required</sup> <a name="exportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix"></a>

```java
public java.lang.String getExportPrefix();
```

- *Type:* java.lang.String

---

##### `exportProjectName`<sup>Required</sup> <a name="exportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName"></a>

```java
public java.lang.String getExportProjectName();
```

- *Type:* java.lang.String

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount"></a>

```java
public java.lang.String getServiceAccount();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### GcpUcConfigConfig <a name="GcpUcConfigConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfigConfig;

GcpUcConfigConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .billingAccountId(java.lang.String)
    .bucketName(java.lang.String)
    .exportDatasetName(java.lang.String)
    .exportProjectName(java.lang.String)
    .serviceAccount(java.lang.String)
//  .cudMetadataConfig(GcpUcConfigCudMetadataConfig)
//  .exportPrefix(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId">billingAccountId</a></code> | <code>java.lang.String</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName">bucketName</a></code> | <code>java.lang.String</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName">exportDatasetName</a></code> | <code>java.lang.String</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName">exportProjectName</a></code> | <code>java.lang.String</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount">serviceAccount</a></code> | <code>java.lang.String</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig">cudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix">exportPrefix</a></code> | <code>java.lang.String</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `billingAccountId`<sup>Required</sup> <a name="billingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId"></a>

```java
public java.lang.String getBillingAccountId();
```

- *Type:* java.lang.String

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName"></a>

```java
public java.lang.String getBucketName();
```

- *Type:* java.lang.String

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `exportDatasetName`<sup>Required</sup> <a name="exportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName"></a>

```java
public java.lang.String getExportDatasetName();
```

- *Type:* java.lang.String

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `exportProjectName`<sup>Required</sup> <a name="exportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName"></a>

```java
public java.lang.String getExportProjectName();
```

- *Type:* java.lang.String

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount"></a>

```java
public java.lang.String getServiceAccount();
```

- *Type:* java.lang.String

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `cudMetadataConfig`<sup>Optional</sup> <a name="cudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig"></a>

```java
public GcpUcConfigCudMetadataConfig getCudMetadataConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `exportPrefix`<sup>Optional</sup> <a name="exportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix"></a>

```java
public java.lang.String getExportPrefix();
```

- *Type:* java.lang.String

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

### GcpUcConfigCudMetadataConfig <a name="GcpUcConfigCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfigCudMetadataConfig;

GcpUcConfigCudMetadataConfig.builder()
    .datasetId(java.lang.String)
    .projectId(java.lang.String)
    .tableId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId">datasetId</a></code> | <code>java.lang.String</code> | The BigQuery dataset ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId">projectId</a></code> | <code>java.lang.String</code> | The Google Cloud project ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId">tableId</a></code> | <code>java.lang.String</code> | The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`. |

---

##### `datasetId`<sup>Required</sup> <a name="datasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId"></a>

```java
public java.lang.String getDatasetId();
```

- *Type:* java.lang.String

The BigQuery dataset ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id | GcpUcConfig#dataset_id}

---

##### `projectId`<sup>Required</sup> <a name="projectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId"></a>

```java
public java.lang.String getProjectId();
```

- *Type:* java.lang.String

The Google Cloud project ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id | GcpUcConfig#project_id}

---

##### `tableId`<sup>Required</sup> <a name="tableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId"></a>

```java
public java.lang.String getTableId();
```

- *Type:* java.lang.String

The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id | GcpUcConfig#table_id}

---

## Classes <a name="Classes" id="Classes"></a>

### GcpUcConfigCudMetadataConfigOutputReference <a name="GcpUcConfigCudMetadataConfigOutputReference" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.gcp_uc_config.GcpUcConfigCudMetadataConfigOutputReference;

new GcpUcConfigCudMetadataConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput">datasetIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput">projectIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput">tableIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId">datasetId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId">projectId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId">tableId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `datasetIdInput`<sup>Optional</sup> <a name="datasetIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput"></a>

```java
public java.lang.String getDatasetIdInput();
```

- *Type:* java.lang.String

---

##### `projectIdInput`<sup>Optional</sup> <a name="projectIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput"></a>

```java
public java.lang.String getProjectIdInput();
```

- *Type:* java.lang.String

---

##### `tableIdInput`<sup>Optional</sup> <a name="tableIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput"></a>

```java
public java.lang.String getTableIdInput();
```

- *Type:* java.lang.String

---

##### `datasetId`<sup>Required</sup> <a name="datasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId"></a>

```java
public java.lang.String getDatasetId();
```

- *Type:* java.lang.String

---

##### `projectId`<sup>Required</sup> <a name="projectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId"></a>

```java
public java.lang.String getProjectId();
```

- *Type:* java.lang.String

---

##### `tableId`<sup>Required</sup> <a name="tableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId"></a>

```java
public java.lang.String getTableId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|GcpUcConfigCudMetadataConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---



