/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayRoutingRuleConfig extends cdktn.TerraformMetaArguments {
  /**
  * Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug AiGatewayRoutingRule#slug}
  */
  readonly slug: string;
  /**
  * Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers AiGatewayRoutingRule#tiers}
  */
  readonly tiers: AiGatewayRoutingRuleTiers[] | cdktn.IResolvable;
}
export interface AiGatewayRoutingRuleTiersClassifier {
  /**
  * Minimum confidence that the picked target must reach. If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold AiGatewayRoutingRule#confidence_threshold}
  */
  readonly confidenceThreshold?: number;
  /**
  * Prompt that tells the decision model about the rule's traffic, up to 2000 characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context AiGatewayRoutingRule#context}
  */
  readonly context?: string;
  /**
  * Canonical name of the decision model on that provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model AiGatewayRoutingRule#model}
  */
  readonly model: string;
  /**
  * Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider AiGatewayRoutingRule#provider}
  */
  readonly provider: string;
}

export function aiGatewayRoutingRuleTiersClassifierToTerraform(struct?: AiGatewayRoutingRuleTiersClassifier | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    confidence_threshold: cdktn.numberToTerraform(struct!.confidenceThreshold),
    context: cdktn.stringToTerraform(struct!.context),
    model: cdktn.stringToTerraform(struct!.model),
    provider: cdktn.stringToTerraform(struct!.provider),
  }
}


export function aiGatewayRoutingRuleTiersClassifierToHclTerraform(struct?: AiGatewayRoutingRuleTiersClassifier | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    confidence_threshold: {
      value: cdktn.numberToHclTerraform(struct!.confidenceThreshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    context: {
      value: cdktn.stringToHclTerraform(struct!.context),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model: {
      value: cdktn.stringToHclTerraform(struct!.model),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provider: {
      value: cdktn.stringToHclTerraform(struct!.provider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiGatewayRoutingRuleTiersClassifierOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiGatewayRoutingRuleTiersClassifier | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._confidenceThreshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.confidenceThreshold = this._confidenceThreshold;
    }
    if (this._context !== undefined) {
      hasAnyValues = true;
      internalValueResult.context = this._context;
    }
    if (this._model !== undefined) {
      hasAnyValues = true;
      internalValueResult.model = this._model;
    }
    if (this._provider !== undefined) {
      hasAnyValues = true;
      internalValueResult.provider = this._provider;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiGatewayRoutingRuleTiersClassifier | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._confidenceThreshold = undefined;
      this._context = undefined;
      this._model = undefined;
      this._provider = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._confidenceThreshold = value.confidenceThreshold;
      this._context = value.context;
      this._model = value.model;
      this._provider = value.provider;
    }
  }

  // confidence_threshold - computed: true, optional: true, required: false
  private _confidenceThreshold?: number; 
  public get confidenceThreshold() {
    return this.getNumberAttribute('confidence_threshold');
  }
  public set confidenceThreshold(value: number) {
    this._confidenceThreshold = value;
  }
  public resetConfidenceThreshold() {
    this._confidenceThreshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get confidenceThresholdInput() {
    return this._confidenceThreshold;
  }

  // context - computed: false, optional: true, required: false
  private _context?: string; 
  public get context() {
    return this.getStringAttribute('context');
  }
  public set context(value: string) {
    this._context = value;
  }
  public resetContext() {
    this._context = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextInput() {
    return this._context;
  }

  // model - computed: false, optional: false, required: true
  private _model?: string; 
  public get model() {
    return this.getStringAttribute('model');
  }
  public set model(value: string) {
    this._model = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modelInput() {
    return this._model;
  }

  // provider - computed: false, optional: false, required: true
  private _provider?: string; 
  public get provider() {
    return this.getStringAttribute('provider');
  }
  public set provider(value: string) {
    this._provider = value;
  }
  // Temporarily expose input value. Use with caution.
  public get providerInput() {
    return this._provider;
  }
}
export interface AiGatewayRoutingRuleTiersTargets {
  /**
  * Marks the default target of a `classified` tier, which receives requests that don't match any rubric. Each `classified` tier must have exactly one default target.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#default AiGatewayRoutingRule#default}
  */
  readonly default?: boolean | cdktn.IResolvable;
  /**
  * Model to route to. Required for a model target.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model AiGatewayRoutingRule#model}
  */
  readonly model?: string;
  /**
  * Slug of the provider to route to, or `*` to route to any provider that serves the model. Required for a model target.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider AiGatewayRoutingRule#provider}
  */
  readonly provider?: string;
  /**
  * Reasoning effort override for a model target. When unset, the caller's and provider's defaults apply. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#reasoning_level AiGatewayRoutingRule#reasoning_level}
  */
  readonly reasoningLevel?: string;
  /**
  * Slug of another routing rule to route to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#routing_rule AiGatewayRoutingRule#routing_rule}
  */
  readonly routingRule?: string;
  /**
  * Description of when the decision model should pick this target, up to 300 characters. Required on every target of a `classified` tier except the default one, and not allowed in other tiers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#rubric AiGatewayRoutingRule#rubric}
  */
  readonly rubric?: string;
  /**
  * Relative weight of the target in a `weighted_affinity` tier. The API uses 1 when it's unset. Not allowed in other tiers. Value must be between 1 and 10000.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#weight AiGatewayRoutingRule#weight}
  */
  readonly weight?: number;
}

export function aiGatewayRoutingRuleTiersTargetsToTerraform(struct?: AiGatewayRoutingRuleTiersTargets | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default: cdktn.booleanToTerraform(struct!.default),
    model: cdktn.stringToTerraform(struct!.model),
    provider: cdktn.stringToTerraform(struct!.provider),
    reasoning_level: cdktn.stringToTerraform(struct!.reasoningLevel),
    routing_rule: cdktn.stringToTerraform(struct!.routingRule),
    rubric: cdktn.stringToTerraform(struct!.rubric),
    weight: cdktn.numberToTerraform(struct!.weight),
  }
}


export function aiGatewayRoutingRuleTiersTargetsToHclTerraform(struct?: AiGatewayRoutingRuleTiersTargets | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default: {
      value: cdktn.booleanToHclTerraform(struct!.default),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    model: {
      value: cdktn.stringToHclTerraform(struct!.model),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provider: {
      value: cdktn.stringToHclTerraform(struct!.provider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    reasoning_level: {
      value: cdktn.stringToHclTerraform(struct!.reasoningLevel),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    routing_rule: {
      value: cdktn.stringToHclTerraform(struct!.routingRule),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    rubric: {
      value: cdktn.stringToHclTerraform(struct!.rubric),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    weight: {
      value: cdktn.numberToHclTerraform(struct!.weight),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiGatewayRoutingRuleTiersTargetsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): AiGatewayRoutingRuleTiersTargets | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._default !== undefined) {
      hasAnyValues = true;
      internalValueResult.default = this._default;
    }
    if (this._model !== undefined) {
      hasAnyValues = true;
      internalValueResult.model = this._model;
    }
    if (this._provider !== undefined) {
      hasAnyValues = true;
      internalValueResult.provider = this._provider;
    }
    if (this._reasoningLevel !== undefined) {
      hasAnyValues = true;
      internalValueResult.reasoningLevel = this._reasoningLevel;
    }
    if (this._routingRule !== undefined) {
      hasAnyValues = true;
      internalValueResult.routingRule = this._routingRule;
    }
    if (this._rubric !== undefined) {
      hasAnyValues = true;
      internalValueResult.rubric = this._rubric;
    }
    if (this._weight !== undefined) {
      hasAnyValues = true;
      internalValueResult.weight = this._weight;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiGatewayRoutingRuleTiersTargets | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._default = undefined;
      this._model = undefined;
      this._provider = undefined;
      this._reasoningLevel = undefined;
      this._routingRule = undefined;
      this._rubric = undefined;
      this._weight = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._default = value.default;
      this._model = value.model;
      this._provider = value.provider;
      this._reasoningLevel = value.reasoningLevel;
      this._routingRule = value.routingRule;
      this._rubric = value.rubric;
      this._weight = value.weight;
    }
  }

  // default - computed: false, optional: true, required: false
  private _default?: boolean | cdktn.IResolvable; 
  public get default() {
    return this.getBooleanAttribute('default');
  }
  public set default(value: boolean | cdktn.IResolvable) {
    this._default = value;
  }
  public resetDefault() {
    this._default = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultInput() {
    return this._default;
  }

  // model - computed: false, optional: true, required: false
  private _model?: string; 
  public get model() {
    return this.getStringAttribute('model');
  }
  public set model(value: string) {
    this._model = value;
  }
  public resetModel() {
    this._model = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelInput() {
    return this._model;
  }

  // provider - computed: false, optional: true, required: false
  private _provider?: string; 
  public get provider() {
    return this.getStringAttribute('provider');
  }
  public set provider(value: string) {
    this._provider = value;
  }
  public resetProvider() {
    this._provider = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerInput() {
    return this._provider;
  }

  // reasoning_level - computed: false, optional: true, required: false
  private _reasoningLevel?: string; 
  public get reasoningLevel() {
    return this.getStringAttribute('reasoning_level');
  }
  public set reasoningLevel(value: string) {
    this._reasoningLevel = value;
  }
  public resetReasoningLevel() {
    this._reasoningLevel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get reasoningLevelInput() {
    return this._reasoningLevel;
  }

  // routing_rule - computed: false, optional: true, required: false
  private _routingRule?: string; 
  public get routingRule() {
    return this.getStringAttribute('routing_rule');
  }
  public set routingRule(value: string) {
    this._routingRule = value;
  }
  public resetRoutingRule() {
    this._routingRule = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get routingRuleInput() {
    return this._routingRule;
  }

  // rubric - computed: false, optional: true, required: false
  private _rubric?: string; 
  public get rubric() {
    return this.getStringAttribute('rubric');
  }
  public set rubric(value: string) {
    this._rubric = value;
  }
  public resetRubric() {
    this._rubric = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rubricInput() {
    return this._rubric;
  }

  // weight - computed: false, optional: true, required: false
  private _weight?: number; 
  public get weight() {
    return this.getNumberAttribute('weight');
  }
  public set weight(value: number) {
    this._weight = value;
  }
  public resetWeight() {
    this._weight = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get weightInput() {
    return this._weight;
  }
}

export class AiGatewayRoutingRuleTiersTargetsList extends cdktn.ComplexList {
  public internalValue? : AiGatewayRoutingRuleTiersTargets[] | cdktn.IResolvable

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
  public get(index: number): AiGatewayRoutingRuleTiersTargetsOutputReference {
    return new AiGatewayRoutingRuleTiersTargetsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface AiGatewayRoutingRuleTiers {
  /**
  * Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#classifier AiGatewayRoutingRule#classifier}
  */
  readonly classifier?: AiGatewayRoutingRuleTiersClassifier;
  /**
  * How the tier orders its targets. `configured` tries them in the order listed. `weighted_affinity` spreads requests by each target's `weight`. `classified`, which lets a decision model pick one target by its `rubric`, is allowed only on the first tier. Valid values are `configured`, `weighted_affinity`, `classified`. Defaults to `"configured"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#ordering AiGatewayRoutingRule#ordering}
  */
  readonly ordering?: string;
  /**
  * Destinations in the tier, in order. A target is either a model, set with `provider` and `model`, or another routing rule, set with `routing_rule`. A routing rule target must be the only target in its tier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#targets AiGatewayRoutingRule#targets}
  */
  readonly targets: AiGatewayRoutingRuleTiersTargets[] | cdktn.IResolvable;
}

export function aiGatewayRoutingRuleTiersToTerraform(struct?: AiGatewayRoutingRuleTiers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    classifier: aiGatewayRoutingRuleTiersClassifierToTerraform(struct!.classifier),
    ordering: cdktn.stringToTerraform(struct!.ordering),
    targets: cdktn.listMapper(aiGatewayRoutingRuleTiersTargetsToTerraform, false)(struct!.targets),
  }
}


export function aiGatewayRoutingRuleTiersToHclTerraform(struct?: AiGatewayRoutingRuleTiers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    classifier: {
      value: aiGatewayRoutingRuleTiersClassifierToHclTerraform(struct!.classifier),
      isBlock: true,
      type: "struct",
      storageClassType: "AiGatewayRoutingRuleTiersClassifier",
    },
    ordering: {
      value: cdktn.stringToHclTerraform(struct!.ordering),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    targets: {
      value: cdktn.listMapperHcl(aiGatewayRoutingRuleTiersTargetsToHclTerraform, false)(struct!.targets),
      isBlock: true,
      type: "list",
      storageClassType: "AiGatewayRoutingRuleTiersTargetsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiGatewayRoutingRuleTiersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): AiGatewayRoutingRuleTiers | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._classifier?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.classifier = this._classifier?.internalValue;
    }
    if (this._ordering !== undefined) {
      hasAnyValues = true;
      internalValueResult.ordering = this._ordering;
    }
    if (this._targets?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.targets = this._targets?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiGatewayRoutingRuleTiers | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._classifier.internalValue = undefined;
      this._ordering = undefined;
      this._targets.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._classifier.internalValue = value.classifier;
      this._ordering = value.ordering;
      this._targets.internalValue = value.targets;
    }
  }

  // classifier - computed: false, optional: true, required: false
  private _classifier = new AiGatewayRoutingRuleTiersClassifierOutputReference(this, "classifier");
  public get classifier() {
    return this._classifier;
  }
  public putClassifier(value: AiGatewayRoutingRuleTiersClassifier) {
    this._classifier.internalValue = value;
  }
  public resetClassifier() {
    this._classifier.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get classifierInput() {
    return this._classifier.internalValue;
  }

  // ordering - computed: true, optional: true, required: false
  private _ordering?: string; 
  public get ordering() {
    return this.getStringAttribute('ordering');
  }
  public set ordering(value: string) {
    this._ordering = value;
  }
  public resetOrdering() {
    this._ordering = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orderingInput() {
    return this._ordering;
  }

  // targets - computed: false, optional: false, required: true
  private _targets = new AiGatewayRoutingRuleTiersTargetsList(this, "targets", false);
  public get targets() {
    return this._targets;
  }
  public putTargets(value: AiGatewayRoutingRuleTiersTargets[] | cdktn.IResolvable) {
    this._targets.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetsInput() {
    return this._targets.internalValue;
  }
}

export class AiGatewayRoutingRuleTiersList extends cdktn.ComplexList {
  public internalValue? : AiGatewayRoutingRuleTiers[] | cdktn.IResolvable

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
  public get(index: number): AiGatewayRoutingRuleTiersOutputReference {
    return new AiGatewayRoutingRuleTiersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule datadog_ai_gateway_routing_rule}
*/
export class AiGatewayRoutingRule extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_routing_rule";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayRoutingRule to import
  * @param importFromId The id of the existing AiGatewayRoutingRule that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayRoutingRule to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_routing_rule", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule datadog_ai_gateway_routing_rule} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayRoutingRuleConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayRoutingRuleConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_routing_rule',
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
    this._slug = config.slug;
    this._tiers.internalValue = config.tiers;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // route_id - computed: true, optional: false, required: false
  public get routeId() {
    return this.getNumberAttribute('route_id');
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

  // tiers - computed: false, optional: false, required: true
  private _tiers = new AiGatewayRoutingRuleTiersList(this, "tiers", false);
  public get tiers() {
    return this._tiers;
  }
  public putTiers(value: AiGatewayRoutingRuleTiers[] | cdktn.IResolvable) {
    this._tiers.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tiersInput() {
    return this._tiers.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      slug: cdktn.stringToTerraform(this._slug),
      tiers: cdktn.listMapper(aiGatewayRoutingRuleTiersToTerraform, false)(this._tiers.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      slug: {
        value: cdktn.stringToHclTerraform(this._slug),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tiers: {
        value: cdktn.listMapperHcl(aiGatewayRoutingRuleTiersToHclTerraform, false)(this._tiers.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "AiGatewayRoutingRuleTiersList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
