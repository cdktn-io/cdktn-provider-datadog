/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayProviderConfig extends cdktn.TerraformMetaArguments {
  /**
  * Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier AiGatewayProvider#cost_multiplier}
  */
  readonly costMultiplier?: number;
  /**
  * ID of the integration account that holds the vendor credentials. Changing it forces a new provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id AiGatewayProvider#integration_account_id}
  */
  readonly integrationAccountId?: string;
  /**
  * Provider-specific integration settings. The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config AiGatewayProvider#integration_config}
  */
  readonly integrationConfig?: AiGatewayProviderIntegrationConfig;
  /**
  * Provider implementation. Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider AiGatewayProvider#known_provider}
  */
  readonly knownProvider: string;
  /**
  * Human-readable name of the provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name AiGatewayProvider#name}
  */
  readonly name: string;
  /**
  * Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug AiGatewayProvider#slug}
  */
  readonly slug: string;
}
export interface AiGatewayProviderIntegrationConfig {
  /**
  * AWS region, for `bedrock` providers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region AiGatewayProvider#bedrock_region}
  */
  readonly bedrockRegion?: string;
  /**
  * Azure AI Foundry project name, for `azure_foundry` providers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project AiGatewayProvider#foundry_project}
  */
  readonly foundryProject?: string;
  /**
  * ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id AiGatewayProvider#foundry_resource_id}
  */
  readonly foundryResourceId?: string;
  /**
  * GCP location, for `gemini` providers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location AiGatewayProvider#location}
  */
  readonly location?: string;
  /**
  * GCP project ID, for `gemini` providers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id AiGatewayProvider#project_id}
  */
  readonly projectId?: string;
  /**
  * Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations AiGatewayProvider#supported_operations}
  */
  readonly supportedOperations?: string[];
}

export function aiGatewayProviderIntegrationConfigToTerraform(struct?: AiGatewayProviderIntegrationConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bedrock_region: cdktn.stringToTerraform(struct!.bedrockRegion),
    foundry_project: cdktn.stringToTerraform(struct!.foundryProject),
    foundry_resource_id: cdktn.stringToTerraform(struct!.foundryResourceId),
    location: cdktn.stringToTerraform(struct!.location),
    project_id: cdktn.stringToTerraform(struct!.projectId),
    supported_operations: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.supportedOperations),
  }
}


export function aiGatewayProviderIntegrationConfigToHclTerraform(struct?: AiGatewayProviderIntegrationConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bedrock_region: {
      value: cdktn.stringToHclTerraform(struct!.bedrockRegion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    foundry_project: {
      value: cdktn.stringToHclTerraform(struct!.foundryProject),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    foundry_resource_id: {
      value: cdktn.stringToHclTerraform(struct!.foundryResourceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    location: {
      value: cdktn.stringToHclTerraform(struct!.location),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    project_id: {
      value: cdktn.stringToHclTerraform(struct!.projectId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    supported_operations: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.supportedOperations),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiGatewayProviderIntegrationConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiGatewayProviderIntegrationConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bedrockRegion !== undefined) {
      hasAnyValues = true;
      internalValueResult.bedrockRegion = this._bedrockRegion;
    }
    if (this._foundryProject !== undefined) {
      hasAnyValues = true;
      internalValueResult.foundryProject = this._foundryProject;
    }
    if (this._foundryResourceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.foundryResourceId = this._foundryResourceId;
    }
    if (this._location !== undefined) {
      hasAnyValues = true;
      internalValueResult.location = this._location;
    }
    if (this._projectId !== undefined) {
      hasAnyValues = true;
      internalValueResult.projectId = this._projectId;
    }
    if (this._supportedOperations !== undefined) {
      hasAnyValues = true;
      internalValueResult.supportedOperations = this._supportedOperations;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiGatewayProviderIntegrationConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bedrockRegion = undefined;
      this._foundryProject = undefined;
      this._foundryResourceId = undefined;
      this._location = undefined;
      this._projectId = undefined;
      this._supportedOperations = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bedrockRegion = value.bedrockRegion;
      this._foundryProject = value.foundryProject;
      this._foundryResourceId = value.foundryResourceId;
      this._location = value.location;
      this._projectId = value.projectId;
      this._supportedOperations = value.supportedOperations;
    }
  }

  // bedrock_region - computed: true, optional: true, required: false
  private _bedrockRegion?: string; 
  public get bedrockRegion() {
    return this.getStringAttribute('bedrock_region');
  }
  public set bedrockRegion(value: string) {
    this._bedrockRegion = value;
  }
  public resetBedrockRegion() {
    this._bedrockRegion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bedrockRegionInput() {
    return this._bedrockRegion;
  }

  // foundry_project - computed: true, optional: true, required: false
  private _foundryProject?: string; 
  public get foundryProject() {
    return this.getStringAttribute('foundry_project');
  }
  public set foundryProject(value: string) {
    this._foundryProject = value;
  }
  public resetFoundryProject() {
    this._foundryProject = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get foundryProjectInput() {
    return this._foundryProject;
  }

  // foundry_resource_id - computed: true, optional: true, required: false
  private _foundryResourceId?: string; 
  public get foundryResourceId() {
    return this.getStringAttribute('foundry_resource_id');
  }
  public set foundryResourceId(value: string) {
    this._foundryResourceId = value;
  }
  public resetFoundryResourceId() {
    this._foundryResourceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get foundryResourceIdInput() {
    return this._foundryResourceId;
  }

  // location - computed: true, optional: true, required: false
  private _location?: string; 
  public get location() {
    return this.getStringAttribute('location');
  }
  public set location(value: string) {
    this._location = value;
  }
  public resetLocation() {
    this._location = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get locationInput() {
    return this._location;
  }

  // project_id - computed: true, optional: true, required: false
  private _projectId?: string; 
  public get projectId() {
    return this.getStringAttribute('project_id');
  }
  public set projectId(value: string) {
    this._projectId = value;
  }
  public resetProjectId() {
    this._projectId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get projectIdInput() {
    return this._projectId;
  }

  // supported_operations - computed: true, optional: true, required: false
  private _supportedOperations?: string[]; 
  public get supportedOperations() {
    return this.getListAttribute('supported_operations');
  }
  public set supportedOperations(value: string[]) {
    this._supportedOperations = value;
  }
  public resetSupportedOperations() {
    this._supportedOperations = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get supportedOperationsInput() {
    return this._supportedOperations;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider datadog_ai_gateway_provider}
*/
export class AiGatewayProvider extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_provider";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayProvider to import
  * @param importFromId The id of the existing AiGatewayProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayProvider to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_provider", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider datadog_ai_gateway_provider} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayProviderConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayProviderConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_provider',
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
    this._costMultiplier = config.costMultiplier;
    this._integrationAccountId = config.integrationAccountId;
    this._integrationConfig.internalValue = config.integrationConfig;
    this._knownProvider = config.knownProvider;
    this._name = config.name;
    this._slug = config.slug;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // cost_multiplier - computed: true, optional: true, required: false
  private _costMultiplier?: number; 
  public get costMultiplier() {
    return this.getNumberAttribute('cost_multiplier');
  }
  public set costMultiplier(value: number) {
    this._costMultiplier = value;
  }
  public resetCostMultiplier() {
    this._costMultiplier = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costMultiplierInput() {
    return this._costMultiplier;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // integration_account_id - computed: false, optional: true, required: false
  private _integrationAccountId?: string; 
  public get integrationAccountId() {
    return this.getStringAttribute('integration_account_id');
  }
  public set integrationAccountId(value: string) {
    this._integrationAccountId = value;
  }
  public resetIntegrationAccountId() {
    this._integrationAccountId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationAccountIdInput() {
    return this._integrationAccountId;
  }

  // integration_config - computed: true, optional: true, required: false
  private _integrationConfig = new AiGatewayProviderIntegrationConfigOutputReference(this, "integration_config");
  public get integrationConfig() {
    return this._integrationConfig;
  }
  public putIntegrationConfig(value: AiGatewayProviderIntegrationConfig) {
    this._integrationConfig.internalValue = value;
  }
  public resetIntegrationConfig() {
    this._integrationConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationConfigInput() {
    return this._integrationConfig.internalValue;
  }

  // known_provider - computed: false, optional: false, required: true
  private _knownProvider?: string; 
  public get knownProvider() {
    return this.getStringAttribute('known_provider');
  }
  public set knownProvider(value: string) {
    this._knownProvider = value;
  }
  // Temporarily expose input value. Use with caution.
  public get knownProviderInput() {
    return this._knownProvider;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // slug - computed: false, optional: false, required: true
  private _slug?: string; 
  public get slug() {
    return this.getStringAttribute('slug');
  }
  public set slug(value: string) {
    this._slug = value;
  }
  // Temporarily expose input value. Use with caution.
  public get slugInput() {
    return this._slug;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      cost_multiplier: cdktn.numberToTerraform(this._costMultiplier),
      integration_account_id: cdktn.stringToTerraform(this._integrationAccountId),
      integration_config: aiGatewayProviderIntegrationConfigToTerraform(this._integrationConfig.internalValue),
      known_provider: cdktn.stringToTerraform(this._knownProvider),
      name: cdktn.stringToTerraform(this._name),
      slug: cdktn.stringToTerraform(this._slug),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      cost_multiplier: {
        value: cdktn.numberToHclTerraform(this._costMultiplier),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      integration_account_id: {
        value: cdktn.stringToHclTerraform(this._integrationAccountId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      integration_config: {
        value: aiGatewayProviderIntegrationConfigToHclTerraform(this._integrationConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AiGatewayProviderIntegrationConfig",
      },
      known_provider: {
        value: cdktn.stringToHclTerraform(this._knownProvider),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      slug: {
        value: cdktn.stringToHclTerraform(this._slug),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
