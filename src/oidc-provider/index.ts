/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface OidcProviderConfig extends cdktn.TerraformMetaArguments {
  /**
  * Expected token audiences. At least one audience is required. When `org_uuid_source` is `aud`, include datadog/{org_uuid} for the organization creating the provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#audiences OidcProvider#audiences}
  */
  readonly audiences: string[];
  /**
  * How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#discovery_type OidcProvider#discovery_type}
  */
  readonly discoveryType: string;
  /**
  * Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#identity_claim_name OidcProvider#identity_claim_name}
  */
  readonly identityClaimName?: string;
  /**
  * HTTPS issuer URL that must match the token issuer. For oidc_discovery, signing keys are located through the issuer discovery document.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#issuer_url OidcProvider#issuer_url}
  */
  readonly issuerUrl: string;
  /**
  * HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#jwks_url OidcProvider#jwks_url}
  */
  readonly jwksUrl?: string;
  /**
  * Optional name of the token claim containing the Datadog organization UUID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_claim_name OidcProvider#org_uuid_claim_name}
  */
  readonly orgUuidClaimName?: string;
  /**
  * Source of the organization UUID in the signed token. The `aud` source accepts a datadog/{org_uuid} audience. Valid values are `aud`, `dd_org_uuid`. Defaults to `"dd_org_uuid"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_source OidcProvider#org_uuid_source}
  */
  readonly orgUuidSource?: string;
  /**
  * Name identifying the provider within the organization.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#provider_name OidcProvider#provider_name}
  */
  readonly providerName: string;
  /**
  * Claim matchers required for every token from this provider, in addition to the persona mapping matchers. Shared issuers can require an exact tenant claim.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#required_claims OidcProvider#required_claims}
  */
  readonly requiredClaims?: OidcProviderRequiredClaims[] | cdktn.IResolvable;
}
export interface OidcProviderRequiredClaims {
  /**
  * Name of the token claim.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#claim OidcProvider#claim}
  */
  readonly claim: string;
  /**
  * Case-sensitive matching mode. Exact compares strings. Glob matches the entire value: * matches any number of characters, including /, and ? matches one character. Other characters are literal; escaping is not supported. Valid values are `exact`, `glob`. Defaults to `"exact"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#mode OidcProvider#mode}
  */
  readonly mode?: string;
  /**
  * Accepted values for this claim.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#values OidcProvider#values}
  */
  readonly values: string[];
}

export function oidcProviderRequiredClaimsToTerraform(struct?: OidcProviderRequiredClaims | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    claim: cdktn.stringToTerraform(struct!.claim),
    mode: cdktn.stringToTerraform(struct!.mode),
    values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.values),
  }
}


export function oidcProviderRequiredClaimsToHclTerraform(struct?: OidcProviderRequiredClaims | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    claim: {
      value: cdktn.stringToHclTerraform(struct!.claim),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    mode: {
      value: cdktn.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.values),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class OidcProviderRequiredClaimsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): OidcProviderRequiredClaims | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._claim !== undefined) {
      hasAnyValues = true;
      internalValueResult.claim = this._claim;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: OidcProviderRequiredClaims | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._claim = undefined;
      this._mode = undefined;
      this._values = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._claim = value.claim;
      this._mode = value.mode;
      this._values = value.values;
    }
  }

  // claim - computed: true, optional: false, required: true
  private _claim?: string; 
  public get claim() {
    return this.getStringAttribute('claim');
  }
  public set claim(value: string) {
    this._claim = value;
  }
  // Temporarily expose input value. Use with caution.
  public get claimInput() {
    return this._claim;
  }

  // mode - computed: true, optional: true, required: false
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  public resetMode() {
    this._mode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }

  // values - computed: true, optional: false, required: true
  private _values?: string[]; 
  public get values() {
    return this.getListAttribute('values');
  }
  public set values(value: string[]) {
    this._values = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}

export class OidcProviderRequiredClaimsList extends cdktn.ComplexList {
  public internalValue? : OidcProviderRequiredClaims[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): OidcProviderRequiredClaimsOutputReference {
    return new OidcProviderRequiredClaimsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider datadog_oidc_provider}
*/
export class OidcProvider extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_oidc_provider";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a OidcProvider resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the OidcProvider to import
  * @param importFromId The id of the existing OidcProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the OidcProvider to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_oidc_provider", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider datadog_oidc_provider} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options OidcProviderConfig
  */
  public constructor(scope: Construct, id: string, config: OidcProviderConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_oidc_provider',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.35.0',
        providerVersionConstraint: '~> 4.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._audiences = config.audiences;
    this._discoveryType = config.discoveryType;
    this._identityClaimName = config.identityClaimName;
    this._issuerUrl = config.issuerUrl;
    this._jwksUrl = config.jwksUrl;
    this._orgUuidClaimName = config.orgUuidClaimName;
    this._orgUuidSource = config.orgUuidSource;
    this._providerName = config.providerName;
    this._requiredClaims.internalValue = config.requiredClaims;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // audiences - computed: false, optional: false, required: true
  private _audiences?: string[]; 
  public get audiences() {
    return this.getListAttribute('audiences');
  }
  public set audiences(value: string[]) {
    this._audiences = value;
  }
  // Temporarily expose input value. Use with caution.
  public get audiencesInput() {
    return this._audiences;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // created_by - computed: true, optional: false, required: false
  public get createdBy() {
    return this.getStringAttribute('created_by');
  }

  // discovery_type - computed: false, optional: false, required: true
  private _discoveryType?: string; 
  public get discoveryType() {
    return this.getStringAttribute('discovery_type');
  }
  public set discoveryType(value: string) {
    this._discoveryType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get discoveryTypeInput() {
    return this._discoveryType;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // identity_claim_name - computed: true, optional: true, required: false
  private _identityClaimName?: string; 
  public get identityClaimName() {
    return this.getStringAttribute('identity_claim_name');
  }
  public set identityClaimName(value: string) {
    this._identityClaimName = value;
  }
  public resetIdentityClaimName() {
    this._identityClaimName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityClaimNameInput() {
    return this._identityClaimName;
  }

  // issuer_url - computed: false, optional: false, required: true
  private _issuerUrl?: string; 
  public get issuerUrl() {
    return this.getStringAttribute('issuer_url');
  }
  public set issuerUrl(value: string) {
    this._issuerUrl = value;
  }
  // Temporarily expose input value. Use with caution.
  public get issuerUrlInput() {
    return this._issuerUrl;
  }

  // jwks_url - computed: true, optional: true, required: false
  private _jwksUrl?: string; 
  public get jwksUrl() {
    return this.getStringAttribute('jwks_url');
  }
  public set jwksUrl(value: string) {
    this._jwksUrl = value;
  }
  public resetJwksUrl() {
    this._jwksUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jwksUrlInput() {
    return this._jwksUrl;
  }

  // org_uuid_claim_name - computed: true, optional: true, required: false
  private _orgUuidClaimName?: string; 
  public get orgUuidClaimName() {
    return this.getStringAttribute('org_uuid_claim_name');
  }
  public set orgUuidClaimName(value: string) {
    this._orgUuidClaimName = value;
  }
  public resetOrgUuidClaimName() {
    this._orgUuidClaimName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orgUuidClaimNameInput() {
    return this._orgUuidClaimName;
  }

  // org_uuid_source - computed: true, optional: true, required: false
  private _orgUuidSource?: string; 
  public get orgUuidSource() {
    return this.getStringAttribute('org_uuid_source');
  }
  public set orgUuidSource(value: string) {
    this._orgUuidSource = value;
  }
  public resetOrgUuidSource() {
    this._orgUuidSource = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orgUuidSourceInput() {
    return this._orgUuidSource;
  }

  // provider_name - computed: false, optional: false, required: true
  private _providerName?: string; 
  public get providerName() {
    return this.getStringAttribute('provider_name');
  }
  public set providerName(value: string) {
    this._providerName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get providerNameInput() {
    return this._providerName;
  }

  // required_claims - computed: true, optional: true, required: false
  private _requiredClaims = new OidcProviderRequiredClaimsList(this, "required_claims", false);
  public get requiredClaims() {
    return this._requiredClaims;
  }
  public putRequiredClaims(value: OidcProviderRequiredClaims[] | cdktn.IResolvable) {
    this._requiredClaims.internalValue = value;
  }
  public resetRequiredClaims() {
    this._requiredClaims.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requiredClaimsInput() {
    return this._requiredClaims.internalValue;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // updated_by - computed: true, optional: false, required: false
  public get updatedBy() {
    return this.getStringAttribute('updated_by');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      audiences: cdktn.listMapper(cdktn.stringToTerraform, false)(this._audiences),
      discovery_type: cdktn.stringToTerraform(this._discoveryType),
      identity_claim_name: cdktn.stringToTerraform(this._identityClaimName),
      issuer_url: cdktn.stringToTerraform(this._issuerUrl),
      jwks_url: cdktn.stringToTerraform(this._jwksUrl),
      org_uuid_claim_name: cdktn.stringToTerraform(this._orgUuidClaimName),
      org_uuid_source: cdktn.stringToTerraform(this._orgUuidSource),
      provider_name: cdktn.stringToTerraform(this._providerName),
      required_claims: cdktn.listMapper(oidcProviderRequiredClaimsToTerraform, false)(this._requiredClaims.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      audiences: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._audiences),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      discovery_type: {
        value: cdktn.stringToHclTerraform(this._discoveryType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      identity_claim_name: {
        value: cdktn.stringToHclTerraform(this._identityClaimName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      issuer_url: {
        value: cdktn.stringToHclTerraform(this._issuerUrl),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      jwks_url: {
        value: cdktn.stringToHclTerraform(this._jwksUrl),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      org_uuid_claim_name: {
        value: cdktn.stringToHclTerraform(this._orgUuidClaimName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      org_uuid_source: {
        value: cdktn.stringToHclTerraform(this._orgUuidSource),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_name: {
        value: cdktn.stringToHclTerraform(this._providerName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      required_claims: {
        value: cdktn.listMapperHcl(oidcProviderRequiredClaimsToHclTerraform, false)(this._requiredClaims.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "OidcProviderRequiredClaimsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
