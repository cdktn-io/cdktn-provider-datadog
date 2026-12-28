# `oidcProvider` Submodule <a name="`oidcProvider` Submodule" id="@cdktn/provider-datadog.oidcProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### OidcProvider <a name="OidcProvider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider | datadog_oidc_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProvider(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  audiences: typing.List[str],
  discovery_type: str,
  issuer_url: str,
  provider_name: str,
  identity_claim_name: str = None,
  jwks_url: str = None,
  org_uuid_claim_name: str = None,
  org_uuid_source: str = None,
  required_claims: IResolvable | typing.List[OidcProviderRequiredClaims] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.audiences">audiences</a></code> | <code>typing.List[str]</code> | Expected token audiences. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.discoveryType">discovery_type</a></code> | <code>str</code> | How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.issuerUrl">issuer_url</a></code> | <code>str</code> | HTTPS issuer URL that must match the token issuer. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.providerName">provider_name</a></code> | <code>str</code> | Name identifying the provider within the organization. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.identityClaimName">identity_claim_name</a></code> | <code>str</code> | Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.jwksUrl">jwks_url</a></code> | <code>str</code> | HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.orgUuidClaimName">org_uuid_claim_name</a></code> | <code>str</code> | Optional name of the token claim containing the Datadog organization UUID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.orgUuidSource">org_uuid_source</a></code> | <code>str</code> | Source of the organization UUID in the signed token. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.requiredClaims">required_claims</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]</code> | Claim matchers required for every token from this provider, in addition to the persona mapping matchers. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `audiences`<sup>Required</sup> <a name="audiences" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.audiences"></a>

- *Type:* typing.List[str]

Expected token audiences.

At least one audience is required. When `org_uuid_source` is `aud`, include datadog/{org_uuid} for the organization creating the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#audiences | OidcProvider#audiences}

---

##### `discovery_type`<sup>Required</sup> <a name="discovery_type" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.discoveryType"></a>

- *Type:* str

How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#discovery_type | OidcProvider#discovery_type}

---

##### `issuer_url`<sup>Required</sup> <a name="issuer_url" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.issuerUrl"></a>

- *Type:* str

HTTPS issuer URL that must match the token issuer.

For oidc_discovery, signing keys are located through the issuer discovery document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#issuer_url | OidcProvider#issuer_url}

---

##### `provider_name`<sup>Required</sup> <a name="provider_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.providerName"></a>

- *Type:* str

Name identifying the provider within the organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#provider_name | OidcProvider#provider_name}

---

##### `identity_claim_name`<sup>Optional</sup> <a name="identity_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.identityClaimName"></a>

- *Type:* str

Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#identity_claim_name | OidcProvider#identity_claim_name}

---

##### `jwks_url`<sup>Optional</sup> <a name="jwks_url" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.jwksUrl"></a>

- *Type:* str

HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#jwks_url | OidcProvider#jwks_url}

---

##### `org_uuid_claim_name`<sup>Optional</sup> <a name="org_uuid_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.orgUuidClaimName"></a>

- *Type:* str

Optional name of the token claim containing the Datadog organization UUID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_claim_name | OidcProvider#org_uuid_claim_name}

---

##### `org_uuid_source`<sup>Optional</sup> <a name="org_uuid_source" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.orgUuidSource"></a>

- *Type:* str

Source of the organization UUID in the signed token.

The `aud` source accepts a datadog/{org_uuid} audience. Valid values are `aud`, `dd_org_uuid`. Defaults to `"dd_org_uuid"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_source | OidcProvider#org_uuid_source}

---

##### `required_claims`<sup>Optional</sup> <a name="required_claims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.requiredClaims"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]

Claim matchers required for every token from this provider, in addition to the persona mapping matchers.

Shared issuers can require an exact tenant claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#required_claims | OidcProvider#required_claims}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims">put_required_claims</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetIdentityClaimName">reset_identity_claim_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetJwksUrl">reset_jwks_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidClaimName">reset_org_uuid_claim_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidSource">reset_org_uuid_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetRequiredClaims">reset_required_claims</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_required_claims` <a name="put_required_claims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims"></a>

```python
def put_required_claims(
  value: IResolvable | typing.List[OidcProviderRequiredClaims]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]

---

##### `reset_identity_claim_name` <a name="reset_identity_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetIdentityClaimName"></a>

```python
def reset_identity_claim_name() -> None
```

##### `reset_jwks_url` <a name="reset_jwks_url" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetJwksUrl"></a>

```python
def reset_jwks_url() -> None
```

##### `reset_org_uuid_claim_name` <a name="reset_org_uuid_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidClaimName"></a>

```python
def reset_org_uuid_claim_name() -> None
```

##### `reset_org_uuid_source` <a name="reset_org_uuid_source" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidSource"></a>

```python
def reset_org_uuid_source() -> None
```

##### `reset_required_claims` <a name="reset_required_claims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetRequiredClaims"></a>

```python
def reset_required_claims() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a OidcProvider resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProvider.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProvider.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProvider.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProvider.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a OidcProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the OidcProvider to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing OidcProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the OidcProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdBy">created_by</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaims">required_claims</a></code> | <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList">OidcProviderRequiredClaimsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedAt">updated_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedBy">updated_by</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiencesInput">audiences_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryTypeInput">discovery_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimNameInput">identity_claim_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrlInput">issuer_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrlInput">jwks_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimNameInput">org_uuid_claim_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSourceInput">org_uuid_source_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerNameInput">provider_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaimsInput">required_claims_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiences">audiences</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryType">discovery_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimName">identity_claim_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrl">issuer_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrl">jwks_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimName">org_uuid_claim_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSource">org_uuid_source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerName">provider_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `created_by`<sup>Required</sup> <a name="created_by" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdBy"></a>

```python
created_by: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `required_claims`<sup>Required</sup> <a name="required_claims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaims"></a>

```python
required_claims: OidcProviderRequiredClaimsList
```

- *Type:* <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList">OidcProviderRequiredClaimsList</a>

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedAt"></a>

```python
updated_at: str
```

- *Type:* str

---

##### `updated_by`<sup>Required</sup> <a name="updated_by" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedBy"></a>

```python
updated_by: str
```

- *Type:* str

---

##### `audiences_input`<sup>Optional</sup> <a name="audiences_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiencesInput"></a>

```python
audiences_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `discovery_type_input`<sup>Optional</sup> <a name="discovery_type_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryTypeInput"></a>

```python
discovery_type_input: str
```

- *Type:* str

---

##### `identity_claim_name_input`<sup>Optional</sup> <a name="identity_claim_name_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimNameInput"></a>

```python
identity_claim_name_input: str
```

- *Type:* str

---

##### `issuer_url_input`<sup>Optional</sup> <a name="issuer_url_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrlInput"></a>

```python
issuer_url_input: str
```

- *Type:* str

---

##### `jwks_url_input`<sup>Optional</sup> <a name="jwks_url_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrlInput"></a>

```python
jwks_url_input: str
```

- *Type:* str

---

##### `org_uuid_claim_name_input`<sup>Optional</sup> <a name="org_uuid_claim_name_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimNameInput"></a>

```python
org_uuid_claim_name_input: str
```

- *Type:* str

---

##### `org_uuid_source_input`<sup>Optional</sup> <a name="org_uuid_source_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSourceInput"></a>

```python
org_uuid_source_input: str
```

- *Type:* str

---

##### `provider_name_input`<sup>Optional</sup> <a name="provider_name_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerNameInput"></a>

```python
provider_name_input: str
```

- *Type:* str

---

##### `required_claims_input`<sup>Optional</sup> <a name="required_claims_input" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaimsInput"></a>

```python
required_claims_input: IResolvable | typing.List[OidcProviderRequiredClaims]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]

---

##### `audiences`<sup>Required</sup> <a name="audiences" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiences"></a>

```python
audiences: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `discovery_type`<sup>Required</sup> <a name="discovery_type" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryType"></a>

```python
discovery_type: str
```

- *Type:* str

---

##### `identity_claim_name`<sup>Required</sup> <a name="identity_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimName"></a>

```python
identity_claim_name: str
```

- *Type:* str

---

##### `issuer_url`<sup>Required</sup> <a name="issuer_url" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrl"></a>

```python
issuer_url: str
```

- *Type:* str

---

##### `jwks_url`<sup>Required</sup> <a name="jwks_url" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrl"></a>

```python
jwks_url: str
```

- *Type:* str

---

##### `org_uuid_claim_name`<sup>Required</sup> <a name="org_uuid_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimName"></a>

```python
org_uuid_claim_name: str
```

- *Type:* str

---

##### `org_uuid_source`<sup>Required</sup> <a name="org_uuid_source" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSource"></a>

```python
org_uuid_source: str
```

- *Type:* str

---

##### `provider_name`<sup>Required</sup> <a name="provider_name" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerName"></a>

```python
provider_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### OidcProviderConfig <a name="OidcProviderConfig" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.Initializer"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProviderConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  audiences: typing.List[str],
  discovery_type: str,
  issuer_url: str,
  provider_name: str,
  identity_claim_name: str = None,
  jwks_url: str = None,
  org_uuid_claim_name: str = None,
  org_uuid_source: str = None,
  required_claims: IResolvable | typing.List[OidcProviderRequiredClaims] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.audiences">audiences</a></code> | <code>typing.List[str]</code> | Expected token audiences. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.discoveryType">discovery_type</a></code> | <code>str</code> | How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.issuerUrl">issuer_url</a></code> | <code>str</code> | HTTPS issuer URL that must match the token issuer. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.providerName">provider_name</a></code> | <code>str</code> | Name identifying the provider within the organization. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.identityClaimName">identity_claim_name</a></code> | <code>str</code> | Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.jwksUrl">jwks_url</a></code> | <code>str</code> | HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidClaimName">org_uuid_claim_name</a></code> | <code>str</code> | Optional name of the token claim containing the Datadog organization UUID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidSource">org_uuid_source</a></code> | <code>str</code> | Source of the organization UUID in the signed token. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.requiredClaims">required_claims</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]</code> | Claim matchers required for every token from this provider, in addition to the persona mapping matchers. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `audiences`<sup>Required</sup> <a name="audiences" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.audiences"></a>

```python
audiences: typing.List[str]
```

- *Type:* typing.List[str]

Expected token audiences.

At least one audience is required. When `org_uuid_source` is `aud`, include datadog/{org_uuid} for the organization creating the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#audiences | OidcProvider#audiences}

---

##### `discovery_type`<sup>Required</sup> <a name="discovery_type" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.discoveryType"></a>

```python
discovery_type: str
```

- *Type:* str

How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#discovery_type | OidcProvider#discovery_type}

---

##### `issuer_url`<sup>Required</sup> <a name="issuer_url" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.issuerUrl"></a>

```python
issuer_url: str
```

- *Type:* str

HTTPS issuer URL that must match the token issuer.

For oidc_discovery, signing keys are located through the issuer discovery document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#issuer_url | OidcProvider#issuer_url}

---

##### `provider_name`<sup>Required</sup> <a name="provider_name" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.providerName"></a>

```python
provider_name: str
```

- *Type:* str

Name identifying the provider within the organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#provider_name | OidcProvider#provider_name}

---

##### `identity_claim_name`<sup>Optional</sup> <a name="identity_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.identityClaimName"></a>

```python
identity_claim_name: str
```

- *Type:* str

Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#identity_claim_name | OidcProvider#identity_claim_name}

---

##### `jwks_url`<sup>Optional</sup> <a name="jwks_url" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.jwksUrl"></a>

```python
jwks_url: str
```

- *Type:* str

HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#jwks_url | OidcProvider#jwks_url}

---

##### `org_uuid_claim_name`<sup>Optional</sup> <a name="org_uuid_claim_name" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidClaimName"></a>

```python
org_uuid_claim_name: str
```

- *Type:* str

Optional name of the token claim containing the Datadog organization UUID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_claim_name | OidcProvider#org_uuid_claim_name}

---

##### `org_uuid_source`<sup>Optional</sup> <a name="org_uuid_source" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidSource"></a>

```python
org_uuid_source: str
```

- *Type:* str

Source of the organization UUID in the signed token.

The `aud` source accepts a datadog/{org_uuid} audience. Valid values are `aud`, `dd_org_uuid`. Defaults to `"dd_org_uuid"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_source | OidcProvider#org_uuid_source}

---

##### `required_claims`<sup>Optional</sup> <a name="required_claims" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.requiredClaims"></a>

```python
required_claims: IResolvable | typing.List[OidcProviderRequiredClaims]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]

Claim matchers required for every token from this provider, in addition to the persona mapping matchers.

Shared issuers can require an exact tenant claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#required_claims | OidcProvider#required_claims}

---

### OidcProviderRequiredClaims <a name="OidcProviderRequiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.Initializer"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProviderRequiredClaims(
  claim: str,
  values: typing.List[str],
  mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.claim">claim</a></code> | <code>str</code> | Name of the token claim. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.values">values</a></code> | <code>typing.List[str]</code> | Accepted values for this claim. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.mode">mode</a></code> | <code>str</code> | Case-sensitive matching mode. |

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.claim"></a>

```python
claim: str
```

- *Type:* str

Name of the token claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#claim | OidcProvider#claim}

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Accepted values for this claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#values | OidcProvider#values}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.mode"></a>

```python
mode: str
```

- *Type:* str

Case-sensitive matching mode.

Exact compares strings. Glob matches the entire value: * matches any number of characters, including /, and ? matches one character. Other characters are literal; escaping is not supported. Valid values are `exact`, `glob`. Defaults to `"exact"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#mode | OidcProvider#mode}

---

## Classes <a name="Classes" id="Classes"></a>

### OidcProviderRequiredClaimsList <a name="OidcProviderRequiredClaimsList" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProviderRequiredClaimsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> OidcProviderRequiredClaimsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[OidcProviderRequiredClaims]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>]

---


### OidcProviderRequiredClaimsOutputReference <a name="OidcProviderRequiredClaimsOutputReference" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import oidc_provider

oidcProvider.OidcProviderRequiredClaimsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resetMode">reset_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_mode` <a name="reset_mode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resetMode"></a>

```python
def reset_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claimInput">claim_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.valuesInput">values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claim">claim</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `claim_input`<sup>Optional</sup> <a name="claim_input" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claimInput"></a>

```python
claim_input: str
```

- *Type:* str

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `values_input`<sup>Optional</sup> <a name="values_input" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.valuesInput"></a>

```python
values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claim"></a>

```python
claim: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | OidcProviderRequiredClaims
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>

---



