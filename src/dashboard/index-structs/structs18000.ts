/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { DashboardWidgetWildcardDefinitionTimeFixed,
dashboardWidgetWildcardDefinitionTimeFixedToTerraform,
dashboardWidgetWildcardDefinitionTimeFixedToHclTerraform,
DashboardWidgetWildcardDefinitionTimeFixedOutputReference,
DashboardWidgetWildcardDefinitionTimeLive,
dashboardWidgetWildcardDefinitionTimeLiveToTerraform,
dashboardWidgetWildcardDefinitionTimeLiveToHclTerraform,
DashboardWidgetWildcardDefinitionTimeLiveOutputReference,
DashboardWidgetWildcardDefinitionRequest,
dashboardWidgetWildcardDefinitionRequestToTerraform,
dashboardWidgetWildcardDefinitionRequestToHclTerraform,
DashboardWidgetWildcardDefinitionRequestList,
DashboardWidgetWildcardDefinitionSpecification,
dashboardWidgetWildcardDefinitionSpecificationToTerraform,
dashboardWidgetWildcardDefinitionSpecificationToHclTerraform,
DashboardWidgetWildcardDefinitionSpecificationOutputReference } from './structs17600';
import { DashboardWidgetWildcardDefinitionCustomLink,
dashboardWidgetWildcardDefinitionCustomLinkToTerraform,
dashboardWidgetWildcardDefinitionCustomLinkToHclTerraform,
DashboardWidgetWildcardDefinitionCustomLinkList,
DashboardWidgetTreemapDefinition,
dashboardWidgetTreemapDefinitionToTerraform,
dashboardWidgetTreemapDefinitionToHclTerraform,
DashboardWidgetTreemapDefinitionOutputReference,
DashboardWidgetWidgetLayout,
dashboardWidgetWidgetLayoutToTerraform,
dashboardWidgetWidgetLayoutToHclTerraform,
DashboardWidgetWidgetLayoutOutputReference } from './structs17200';
import { DashboardWidgetAlertGraphDefinition,
dashboardWidgetAlertGraphDefinitionToTerraform,
dashboardWidgetAlertGraphDefinitionToHclTerraform,
DashboardWidgetAlertGraphDefinitionOutputReference,
DashboardWidgetAlertValueDefinition,
dashboardWidgetAlertValueDefinitionToTerraform,
dashboardWidgetAlertValueDefinitionToHclTerraform,
DashboardWidgetAlertValueDefinitionOutputReference,
DashboardWidgetBarChartDefinition,
dashboardWidgetBarChartDefinitionToTerraform,
dashboardWidgetBarChartDefinitionToHclTerraform,
DashboardWidgetBarChartDefinitionOutputReference } from './structs0';
import { DashboardWidgetChangeDefinition,
dashboardWidgetChangeDefinitionToTerraform,
dashboardWidgetChangeDefinitionToHclTerraform,
DashboardWidgetChangeDefinitionOutputReference,
DashboardWidgetCheckStatusDefinition,
dashboardWidgetCheckStatusDefinitionToTerraform,
dashboardWidgetCheckStatusDefinitionToHclTerraform,
DashboardWidgetCheckStatusDefinitionOutputReference } from './structs400';
import { DashboardWidgetCohortDefinition,
dashboardWidgetCohortDefinitionToTerraform,
dashboardWidgetCohortDefinitionToHclTerraform,
DashboardWidgetCohortDefinitionOutputReference,
DashboardWidgetDistributionDefinition,
dashboardWidgetDistributionDefinitionToTerraform,
dashboardWidgetDistributionDefinitionToHclTerraform,
DashboardWidgetDistributionDefinitionOutputReference } from './structs800';
import { DashboardWidgetEmbeddedAppDefinition,
dashboardWidgetEmbeddedAppDefinitionToTerraform,
dashboardWidgetEmbeddedAppDefinitionToHclTerraform,
DashboardWidgetEmbeddedAppDefinitionOutputReference,
DashboardWidgetEventStreamDefinition,
dashboardWidgetEventStreamDefinitionToTerraform,
dashboardWidgetEventStreamDefinitionToHclTerraform,
DashboardWidgetEventStreamDefinitionOutputReference,
DashboardWidgetEventTimelineDefinition,
dashboardWidgetEventTimelineDefinitionToTerraform,
dashboardWidgetEventTimelineDefinitionToHclTerraform,
DashboardWidgetEventTimelineDefinitionOutputReference,
DashboardWidgetFreeTextDefinition,
dashboardWidgetFreeTextDefinitionToTerraform,
dashboardWidgetFreeTextDefinitionToHclTerraform,
DashboardWidgetFreeTextDefinitionOutputReference,
DashboardWidgetFunnelDefinition,
dashboardWidgetFunnelDefinitionToTerraform,
dashboardWidgetFunnelDefinitionToHclTerraform,
DashboardWidgetFunnelDefinitionOutputReference,
DashboardWidgetGeomapDefinition,
dashboardWidgetGeomapDefinitionToTerraform,
dashboardWidgetGeomapDefinitionToHclTerraform,
DashboardWidgetGeomapDefinitionOutputReference } from './structs1200';
import { DashboardWidgetGroupDefinition,
dashboardWidgetGroupDefinitionToTerraform,
dashboardWidgetGroupDefinitionToHclTerraform,
DashboardWidgetGroupDefinitionOutputReference } from './structs8400';
import { DashboardWidgetHeatmapDefinition,
dashboardWidgetHeatmapDefinitionToTerraform,
dashboardWidgetHeatmapDefinitionToHclTerraform,
DashboardWidgetHeatmapDefinitionOutputReference } from './structs8800';
import { DashboardWidgetHostmapDefinition,
dashboardWidgetHostmapDefinitionToTerraform,
dashboardWidgetHostmapDefinitionToHclTerraform,
DashboardWidgetHostmapDefinitionOutputReference,
DashboardWidgetIframeDefinition,
dashboardWidgetIframeDefinitionToTerraform,
dashboardWidgetIframeDefinitionToHclTerraform,
DashboardWidgetIframeDefinitionOutputReference,
DashboardWidgetImageDefinition,
dashboardWidgetImageDefinitionToTerraform,
dashboardWidgetImageDefinitionToHclTerraform,
DashboardWidgetImageDefinitionOutputReference,
DashboardWidgetListStreamDefinition,
dashboardWidgetListStreamDefinitionToTerraform,
dashboardWidgetListStreamDefinitionToHclTerraform,
DashboardWidgetListStreamDefinitionOutputReference,
DashboardWidgetLogStreamDefinition,
dashboardWidgetLogStreamDefinitionToTerraform,
dashboardWidgetLogStreamDefinitionToHclTerraform,
DashboardWidgetLogStreamDefinitionOutputReference,
DashboardWidgetManageStatusDefinition,
dashboardWidgetManageStatusDefinitionToTerraform,
dashboardWidgetManageStatusDefinitionToHclTerraform,
DashboardWidgetManageStatusDefinitionOutputReference,
DashboardWidgetNoteDefinition,
dashboardWidgetNoteDefinitionToTerraform,
dashboardWidgetNoteDefinitionToHclTerraform,
DashboardWidgetNoteDefinitionOutputReference,
DashboardWidgetPointPlotDefinition,
dashboardWidgetPointPlotDefinitionToTerraform,
dashboardWidgetPointPlotDefinitionToHclTerraform,
DashboardWidgetPointPlotDefinitionOutputReference,
DashboardWidgetPowerpackDefinition,
dashboardWidgetPowerpackDefinitionToTerraform,
dashboardWidgetPowerpackDefinitionToHclTerraform,
DashboardWidgetPowerpackDefinitionOutputReference } from './structs10000';
import { DashboardWidgetProductAnalyticsFunnelDefinition,
dashboardWidgetProductAnalyticsFunnelDefinitionToTerraform,
dashboardWidgetProductAnalyticsFunnelDefinitionToHclTerraform,
DashboardWidgetProductAnalyticsFunnelDefinitionOutputReference } from './structs10400';
import { DashboardWidgetQueryTableDefinition,
dashboardWidgetQueryTableDefinitionToTerraform,
dashboardWidgetQueryTableDefinitionToHclTerraform,
DashboardWidgetQueryTableDefinitionOutputReference,
DashboardWidgetQueryValueDefinition,
dashboardWidgetQueryValueDefinitionToTerraform,
dashboardWidgetQueryValueDefinitionToHclTerraform,
DashboardWidgetQueryValueDefinitionOutputReference } from './structs10800';
import { DashboardWidgetRetentionCurveDefinition,
dashboardWidgetRetentionCurveDefinitionToTerraform,
dashboardWidgetRetentionCurveDefinitionToHclTerraform,
DashboardWidgetRetentionCurveDefinitionOutputReference,
DashboardWidgetRunWorkflowDefinition,
dashboardWidgetRunWorkflowDefinitionToTerraform,
dashboardWidgetRunWorkflowDefinitionToHclTerraform,
DashboardWidgetRunWorkflowDefinitionOutputReference,
DashboardWidgetSankeyDefinition,
dashboardWidgetSankeyDefinitionToTerraform,
dashboardWidgetSankeyDefinitionToHclTerraform,
DashboardWidgetSankeyDefinitionOutputReference } from './structs11200';
import { DashboardWidgetScatterplotDefinition,
dashboardWidgetScatterplotDefinitionToTerraform,
dashboardWidgetScatterplotDefinitionToHclTerraform,
DashboardWidgetScatterplotDefinitionOutputReference,
DashboardWidgetServiceLevelObjectiveDefinition,
dashboardWidgetServiceLevelObjectiveDefinitionToTerraform,
dashboardWidgetServiceLevelObjectiveDefinitionToHclTerraform,
DashboardWidgetServiceLevelObjectiveDefinitionOutputReference,
DashboardWidgetServicemapDefinition,
dashboardWidgetServicemapDefinitionToTerraform,
dashboardWidgetServicemapDefinitionToHclTerraform,
DashboardWidgetServicemapDefinitionOutputReference,
DashboardWidgetSloListDefinition,
dashboardWidgetSloListDefinitionToTerraform,
dashboardWidgetSloListDefinitionToHclTerraform,
DashboardWidgetSloListDefinitionOutputReference } from './structs12000';
import { DashboardWidgetSplitGraphDefinition,
dashboardWidgetSplitGraphDefinitionToTerraform,
dashboardWidgetSplitGraphDefinitionToHclTerraform,
DashboardWidgetSplitGraphDefinitionOutputReference } from './structs15600';
import { DashboardWidgetSunburstDefinition,
dashboardWidgetSunburstDefinitionToTerraform,
dashboardWidgetSunburstDefinitionToHclTerraform,
DashboardWidgetSunburstDefinitionOutputReference } from './structs16000';
import { DashboardWidgetTimeseriesDefinition,
dashboardWidgetTimeseriesDefinitionToTerraform,
dashboardWidgetTimeseriesDefinitionToHclTerraform,
DashboardWidgetTimeseriesDefinitionOutputReference } from './structs16400';
import { DashboardWidgetToplistDefinition,
dashboardWidgetToplistDefinitionToTerraform,
dashboardWidgetToplistDefinitionToHclTerraform,
DashboardWidgetToplistDefinitionOutputReference,
DashboardWidgetTopologyMapDefinition,
dashboardWidgetTopologyMapDefinitionToTerraform,
dashboardWidgetTopologyMapDefinitionToHclTerraform,
DashboardWidgetTopologyMapDefinitionOutputReference,
DashboardWidgetTraceServiceDefinition,
dashboardWidgetTraceServiceDefinitionToTerraform,
dashboardWidgetTraceServiceDefinitionToHclTerraform,
DashboardWidgetTraceServiceDefinitionOutputReference } from './structs16800';
export interface DashboardWidgetWildcardDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetWildcardDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetWildcardDefinitionTimeLive;
}

export function dashboardWidgetWildcardDefinitionTimeToTerraform(struct?: DashboardWidgetWildcardDefinitionTimeOutputReference | DashboardWidgetWildcardDefinitionTime): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fixed: dashboardWidgetWildcardDefinitionTimeFixedToTerraform(struct!.fixed),
    live: dashboardWidgetWildcardDefinitionTimeLiveToTerraform(struct!.live),
  }
}


export function dashboardWidgetWildcardDefinitionTimeToHclTerraform(struct?: DashboardWidgetWildcardDefinitionTimeOutputReference | DashboardWidgetWildcardDefinitionTime): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fixed: {
      value: dashboardWidgetWildcardDefinitionTimeFixedToHclTerraform(struct!.fixed),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionTimeFixedList",
    },
    live: {
      value: dashboardWidgetWildcardDefinitionTimeLiveToHclTerraform(struct!.live),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionTimeLiveList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetWildcardDefinitionTimeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetWildcardDefinitionTime | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fixed?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.fixed = this._fixed?.internalValue;
    }
    if (this._live?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.live = this._live?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetWildcardDefinitionTime | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._fixed.internalValue = undefined;
      this._live.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._fixed.internalValue = value.fixed;
      this._live.internalValue = value.live;
    }
  }

  // fixed - computed: false, optional: true, required: false
  private _fixed = new DashboardWidgetWildcardDefinitionTimeFixedOutputReference(this, "fixed");
  public get fixed() {
    return this._fixed;
  }
  public putFixed(value: DashboardWidgetWildcardDefinitionTimeFixed) {
    this._fixed.internalValue = value;
  }
  public resetFixed() {
    this._fixed.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fixedInput() {
    return this._fixed.internalValue;
  }

  // live - computed: false, optional: true, required: false
  private _live = new DashboardWidgetWildcardDefinitionTimeLiveOutputReference(this, "live");
  public get live() {
    return this._live;
  }
  public putLive(value: DashboardWidgetWildcardDefinitionTimeLive) {
    this._live.internalValue = value;
  }
  public resetLive() {
    this._live.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liveInput() {
    return this._live.internalValue;
  }
}
export interface DashboardWidgetWildcardDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_link Dashboard#custom_link}
  */
  readonly customLink?: DashboardWidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#request Dashboard#request}
  */
  readonly request?: DashboardWidgetWildcardDefinitionRequest[] | cdktn.IResolvable;
  /**
  * specification block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#specification Dashboard#specification}
  */
  readonly specification?: DashboardWidgetWildcardDefinitionSpecification;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetWildcardDefinitionTime;
}

export function dashboardWidgetWildcardDefinitionToTerraform(struct?: DashboardWidgetWildcardDefinitionOutputReference | DashboardWidgetWildcardDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(dashboardWidgetWildcardDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(dashboardWidgetWildcardDefinitionRequestToTerraform, true)(struct!.request),
    specification: dashboardWidgetWildcardDefinitionSpecificationToTerraform(struct!.specification),
    time: dashboardWidgetWildcardDefinitionTimeToTerraform(struct!.time),
  }
}


export function dashboardWidgetWildcardDefinitionToHclTerraform(struct?: DashboardWidgetWildcardDefinitionOutputReference | DashboardWidgetWildcardDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hide_incomplete_cost_data: {
      value: cdktn.booleanToHclTerraform(struct!.hideIncompleteCostData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_align: {
      value: cdktn.stringToHclTerraform(struct!.titleAlign),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_size: {
      value: cdktn.stringToHclTerraform(struct!.titleSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_link: {
      value: cdktn.listMapperHcl(dashboardWidgetWildcardDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionCustomLinkList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardWidgetWildcardDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionRequestList",
    },
    specification: {
      value: dashboardWidgetWildcardDefinitionSpecificationToHclTerraform(struct!.specification),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionSpecificationList",
    },
    time: {
      value: dashboardWidgetWildcardDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionTimeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetWildcardDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetWildcardDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    if (this._titleAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleAlign = this._titleAlign;
    }
    if (this._titleSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleSize = this._titleSize;
    }
    if (this._customLink?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customLink = this._customLink?.internalValue;
    }
    if (this._request?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.request = this._request?.internalValue;
    }
    if (this._specification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.specification = this._specification?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetWildcardDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._request.internalValue = undefined;
      this._specification.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._request.internalValue = value.request;
      this._specification.internalValue = value.specification;
      this._time.internalValue = value.time;
    }
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // hide_incomplete_cost_data - computed: true, optional: true, required: false
  private _hideIncompleteCostData?: boolean | cdktn.IResolvable; 
  public get hideIncompleteCostData() {
    return this.getBooleanAttribute('hide_incomplete_cost_data');
  }
  public set hideIncompleteCostData(value: boolean | cdktn.IResolvable) {
    this._hideIncompleteCostData = value;
  }
  public resetHideIncompleteCostData() {
    this._hideIncompleteCostData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hideIncompleteCostDataInput() {
    return this._hideIncompleteCostData;
  }

  // live_span - computed: false, optional: true, required: false
  private _liveSpan?: string; 
  public get liveSpan() {
    return this.getStringAttribute('live_span');
  }
  public set liveSpan(value: string) {
    this._liveSpan = value;
  }
  public resetLiveSpan() {
    this._liveSpan = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liveSpanInput() {
    return this._liveSpan;
  }

  // title - computed: false, optional: true, required: false
  private _title?: string; 
  public get title() {
    return this.getStringAttribute('title');
  }
  public set title(value: string) {
    this._title = value;
  }
  public resetTitle() {
    this._title = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleInput() {
    return this._title;
  }

  // title_align - computed: false, optional: true, required: false
  private _titleAlign?: string; 
  public get titleAlign() {
    return this.getStringAttribute('title_align');
  }
  public set titleAlign(value: string) {
    this._titleAlign = value;
  }
  public resetTitleAlign() {
    this._titleAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleAlignInput() {
    return this._titleAlign;
  }

  // title_size - computed: false, optional: true, required: false
  private _titleSize?: string; 
  public get titleSize() {
    return this.getStringAttribute('title_size');
  }
  public set titleSize(value: string) {
    this._titleSize = value;
  }
  public resetTitleSize() {
    this._titleSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleSizeInput() {
    return this._titleSize;
  }

  // custom_link - computed: false, optional: true, required: false
  private _customLink = new DashboardWidgetWildcardDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardWidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput() {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardWidgetWildcardDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardWidgetWildcardDefinitionRequest[] | cdktn.IResolvable) {
    this._request.internalValue = value;
  }
  public resetRequest() {
    this._request.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // specification - computed: false, optional: true, required: false
  private _specification = new DashboardWidgetWildcardDefinitionSpecificationOutputReference(this, "specification");
  public get specification() {
    return this._specification;
  }
  public putSpecification(value: DashboardWidgetWildcardDefinitionSpecification) {
    this._specification.internalValue = value;
  }
  public resetSpecification() {
    this._specification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get specificationInput() {
    return this._specification.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardWidgetWildcardDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetWildcardDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput() {
    return this._time.internalValue;
  }
}
export interface DashboardWidget {
  /**
  * The ID of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#id Dashboard#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: number;
  /**
  * alert_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alert_graph_definition Dashboard#alert_graph_definition}
  */
  readonly alertGraphDefinition?: DashboardWidgetAlertGraphDefinition;
  /**
  * alert_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alert_value_definition Dashboard#alert_value_definition}
  */
  readonly alertValueDefinition?: DashboardWidgetAlertValueDefinition;
  /**
  * bar_chart_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#bar_chart_definition Dashboard#bar_chart_definition}
  */
  readonly barChartDefinition?: DashboardWidgetBarChartDefinition;
  /**
  * change_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#change_definition Dashboard#change_definition}
  */
  readonly changeDefinition?: DashboardWidgetChangeDefinition;
  /**
  * check_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#check_status_definition Dashboard#check_status_definition}
  */
  readonly checkStatusDefinition?: DashboardWidgetCheckStatusDefinition;
  /**
  * cohort_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cohort_definition Dashboard#cohort_definition}
  */
  readonly cohortDefinition?: DashboardWidgetCohortDefinition;
  /**
  * distribution_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#distribution_definition Dashboard#distribution_definition}
  */
  readonly distributionDefinition?: DashboardWidgetDistributionDefinition;
  /**
  * embedded_app_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#embedded_app_definition Dashboard#embedded_app_definition}
  */
  readonly embeddedAppDefinition?: DashboardWidgetEmbeddedAppDefinition;
  /**
  * event_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#event_stream_definition Dashboard#event_stream_definition}
  */
  readonly eventStreamDefinition?: DashboardWidgetEventStreamDefinition;
  /**
  * event_timeline_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#event_timeline_definition Dashboard#event_timeline_definition}
  */
  readonly eventTimelineDefinition?: DashboardWidgetEventTimelineDefinition;
  /**
  * free_text_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#free_text_definition Dashboard#free_text_definition}
  */
  readonly freeTextDefinition?: DashboardWidgetFreeTextDefinition;
  /**
  * funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#funnel_definition Dashboard#funnel_definition}
  */
  readonly funnelDefinition?: DashboardWidgetFunnelDefinition;
  /**
  * geomap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#geomap_definition Dashboard#geomap_definition}
  */
  readonly geomapDefinition?: DashboardWidgetGeomapDefinition;
  /**
  * group_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_definition Dashboard#group_definition}
  */
  readonly groupDefinition?: DashboardWidgetGroupDefinition;
  /**
  * heatmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#heatmap_definition Dashboard#heatmap_definition}
  */
  readonly heatmapDefinition?: DashboardWidgetHeatmapDefinition;
  /**
  * hostmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hostmap_definition Dashboard#hostmap_definition}
  */
  readonly hostmapDefinition?: DashboardWidgetHostmapDefinition;
  /**
  * iframe_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#iframe_definition Dashboard#iframe_definition}
  */
  readonly iframeDefinition?: DashboardWidgetIframeDefinition;
  /**
  * image_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#image_definition Dashboard#image_definition}
  */
  readonly imageDefinition?: DashboardWidgetImageDefinition;
  /**
  * list_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#list_stream_definition Dashboard#list_stream_definition}
  */
  readonly listStreamDefinition?: DashboardWidgetListStreamDefinition;
  /**
  * log_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#log_stream_definition Dashboard#log_stream_definition}
  */
  readonly logStreamDefinition?: DashboardWidgetLogStreamDefinition;
  /**
  * manage_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#manage_status_definition Dashboard#manage_status_definition}
  */
  readonly manageStatusDefinition?: DashboardWidgetManageStatusDefinition;
  /**
  * note_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#note_definition Dashboard#note_definition}
  */
  readonly noteDefinition?: DashboardWidgetNoteDefinition;
  /**
  * point_plot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#point_plot_definition Dashboard#point_plot_definition}
  */
  readonly pointPlotDefinition?: DashboardWidgetPointPlotDefinition;
  /**
  * powerpack_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#powerpack_definition Dashboard#powerpack_definition}
  */
  readonly powerpackDefinition?: DashboardWidgetPowerpackDefinition;
  /**
  * product_analytics_funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#product_analytics_funnel_definition Dashboard#product_analytics_funnel_definition}
  */
  readonly productAnalyticsFunnelDefinition?: DashboardWidgetProductAnalyticsFunnelDefinition;
  /**
  * query_table_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query_table_definition Dashboard#query_table_definition}
  */
  readonly queryTableDefinition?: DashboardWidgetQueryTableDefinition;
  /**
  * query_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query_value_definition Dashboard#query_value_definition}
  */
  readonly queryValueDefinition?: DashboardWidgetQueryValueDefinition;
  /**
  * retention_curve_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#retention_curve_definition Dashboard#retention_curve_definition}
  */
  readonly retentionCurveDefinition?: DashboardWidgetRetentionCurveDefinition;
  /**
  * run_workflow_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#run_workflow_definition Dashboard#run_workflow_definition}
  */
  readonly runWorkflowDefinition?: DashboardWidgetRunWorkflowDefinition;
  /**
  * sankey_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sankey_definition Dashboard#sankey_definition}
  */
  readonly sankeyDefinition?: DashboardWidgetSankeyDefinition;
  /**
  * scatterplot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#scatterplot_definition Dashboard#scatterplot_definition}
  */
  readonly scatterplotDefinition?: DashboardWidgetScatterplotDefinition;
  /**
  * service_level_objective_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service_level_objective_definition Dashboard#service_level_objective_definition}
  */
  readonly serviceLevelObjectiveDefinition?: DashboardWidgetServiceLevelObjectiveDefinition;
  /**
  * servicemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#servicemap_definition Dashboard#servicemap_definition}
  */
  readonly servicemapDefinition?: DashboardWidgetServicemapDefinition;
  /**
  * slo_list_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#slo_list_definition Dashboard#slo_list_definition}
  */
  readonly sloListDefinition?: DashboardWidgetSloListDefinition;
  /**
  * split_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#split_graph_definition Dashboard#split_graph_definition}
  */
  readonly splitGraphDefinition?: DashboardWidgetSplitGraphDefinition;
  /**
  * sunburst_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sunburst_definition Dashboard#sunburst_definition}
  */
  readonly sunburstDefinition?: DashboardWidgetSunburstDefinition;
  /**
  * timeseries_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timeseries_definition Dashboard#timeseries_definition}
  */
  readonly timeseriesDefinition?: DashboardWidgetTimeseriesDefinition;
  /**
  * toplist_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#toplist_definition Dashboard#toplist_definition}
  */
  readonly toplistDefinition?: DashboardWidgetToplistDefinition;
  /**
  * topology_map_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#topology_map_definition Dashboard#topology_map_definition}
  */
  readonly topologyMapDefinition?: DashboardWidgetTopologyMapDefinition;
  /**
  * trace_service_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#trace_service_definition Dashboard#trace_service_definition}
  */
  readonly traceServiceDefinition?: DashboardWidgetTraceServiceDefinition;
  /**
  * treemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#treemap_definition Dashboard#treemap_definition}
  */
  readonly treemapDefinition?: DashboardWidgetTreemapDefinition;
  /**
  * widget_layout block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#widget_layout Dashboard#widget_layout}
  */
  readonly widgetLayout?: DashboardWidgetWidgetLayout;
  /**
  * wildcard_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#wildcard_definition Dashboard#wildcard_definition}
  */
  readonly wildcardDefinition?: DashboardWidgetWildcardDefinition;
}

export function dashboardWidgetToTerraform(struct?: DashboardWidget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.numberToTerraform(struct!.id),
    alert_graph_definition: dashboardWidgetAlertGraphDefinitionToTerraform(struct!.alertGraphDefinition),
    alert_value_definition: dashboardWidgetAlertValueDefinitionToTerraform(struct!.alertValueDefinition),
    bar_chart_definition: dashboardWidgetBarChartDefinitionToTerraform(struct!.barChartDefinition),
    change_definition: dashboardWidgetChangeDefinitionToTerraform(struct!.changeDefinition),
    check_status_definition: dashboardWidgetCheckStatusDefinitionToTerraform(struct!.checkStatusDefinition),
    cohort_definition: dashboardWidgetCohortDefinitionToTerraform(struct!.cohortDefinition),
    distribution_definition: dashboardWidgetDistributionDefinitionToTerraform(struct!.distributionDefinition),
    embedded_app_definition: dashboardWidgetEmbeddedAppDefinitionToTerraform(struct!.embeddedAppDefinition),
    event_stream_definition: dashboardWidgetEventStreamDefinitionToTerraform(struct!.eventStreamDefinition),
    event_timeline_definition: dashboardWidgetEventTimelineDefinitionToTerraform(struct!.eventTimelineDefinition),
    free_text_definition: dashboardWidgetFreeTextDefinitionToTerraform(struct!.freeTextDefinition),
    funnel_definition: dashboardWidgetFunnelDefinitionToTerraform(struct!.funnelDefinition),
    geomap_definition: dashboardWidgetGeomapDefinitionToTerraform(struct!.geomapDefinition),
    group_definition: dashboardWidgetGroupDefinitionToTerraform(struct!.groupDefinition),
    heatmap_definition: dashboardWidgetHeatmapDefinitionToTerraform(struct!.heatmapDefinition),
    hostmap_definition: dashboardWidgetHostmapDefinitionToTerraform(struct!.hostmapDefinition),
    iframe_definition: dashboardWidgetIframeDefinitionToTerraform(struct!.iframeDefinition),
    image_definition: dashboardWidgetImageDefinitionToTerraform(struct!.imageDefinition),
    list_stream_definition: dashboardWidgetListStreamDefinitionToTerraform(struct!.listStreamDefinition),
    log_stream_definition: dashboardWidgetLogStreamDefinitionToTerraform(struct!.logStreamDefinition),
    manage_status_definition: dashboardWidgetManageStatusDefinitionToTerraform(struct!.manageStatusDefinition),
    note_definition: dashboardWidgetNoteDefinitionToTerraform(struct!.noteDefinition),
    point_plot_definition: dashboardWidgetPointPlotDefinitionToTerraform(struct!.pointPlotDefinition),
    powerpack_definition: dashboardWidgetPowerpackDefinitionToTerraform(struct!.powerpackDefinition),
    product_analytics_funnel_definition: dashboardWidgetProductAnalyticsFunnelDefinitionToTerraform(struct!.productAnalyticsFunnelDefinition),
    query_table_definition: dashboardWidgetQueryTableDefinitionToTerraform(struct!.queryTableDefinition),
    query_value_definition: dashboardWidgetQueryValueDefinitionToTerraform(struct!.queryValueDefinition),
    retention_curve_definition: dashboardWidgetRetentionCurveDefinitionToTerraform(struct!.retentionCurveDefinition),
    run_workflow_definition: dashboardWidgetRunWorkflowDefinitionToTerraform(struct!.runWorkflowDefinition),
    sankey_definition: dashboardWidgetSankeyDefinitionToTerraform(struct!.sankeyDefinition),
    scatterplot_definition: dashboardWidgetScatterplotDefinitionToTerraform(struct!.scatterplotDefinition),
    service_level_objective_definition: dashboardWidgetServiceLevelObjectiveDefinitionToTerraform(struct!.serviceLevelObjectiveDefinition),
    servicemap_definition: dashboardWidgetServicemapDefinitionToTerraform(struct!.servicemapDefinition),
    slo_list_definition: dashboardWidgetSloListDefinitionToTerraform(struct!.sloListDefinition),
    split_graph_definition: dashboardWidgetSplitGraphDefinitionToTerraform(struct!.splitGraphDefinition),
    sunburst_definition: dashboardWidgetSunburstDefinitionToTerraform(struct!.sunburstDefinition),
    timeseries_definition: dashboardWidgetTimeseriesDefinitionToTerraform(struct!.timeseriesDefinition),
    toplist_definition: dashboardWidgetToplistDefinitionToTerraform(struct!.toplistDefinition),
    topology_map_definition: dashboardWidgetTopologyMapDefinitionToTerraform(struct!.topologyMapDefinition),
    trace_service_definition: dashboardWidgetTraceServiceDefinitionToTerraform(struct!.traceServiceDefinition),
    treemap_definition: dashboardWidgetTreemapDefinitionToTerraform(struct!.treemapDefinition),
    widget_layout: dashboardWidgetWidgetLayoutToTerraform(struct!.widgetLayout),
    wildcard_definition: dashboardWidgetWildcardDefinitionToTerraform(struct!.wildcardDefinition),
  }
}


export function dashboardWidgetToHclTerraform(struct?: DashboardWidget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.numberToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    alert_graph_definition: {
      value: dashboardWidgetAlertGraphDefinitionToHclTerraform(struct!.alertGraphDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetAlertGraphDefinitionList",
    },
    alert_value_definition: {
      value: dashboardWidgetAlertValueDefinitionToHclTerraform(struct!.alertValueDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetAlertValueDefinitionList",
    },
    bar_chart_definition: {
      value: dashboardWidgetBarChartDefinitionToHclTerraform(struct!.barChartDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetBarChartDefinitionList",
    },
    change_definition: {
      value: dashboardWidgetChangeDefinitionToHclTerraform(struct!.changeDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionList",
    },
    check_status_definition: {
      value: dashboardWidgetCheckStatusDefinitionToHclTerraform(struct!.checkStatusDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetCheckStatusDefinitionList",
    },
    cohort_definition: {
      value: dashboardWidgetCohortDefinitionToHclTerraform(struct!.cohortDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetCohortDefinitionList",
    },
    distribution_definition: {
      value: dashboardWidgetDistributionDefinitionToHclTerraform(struct!.distributionDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetDistributionDefinitionList",
    },
    embedded_app_definition: {
      value: dashboardWidgetEmbeddedAppDefinitionToHclTerraform(struct!.embeddedAppDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetEmbeddedAppDefinitionList",
    },
    event_stream_definition: {
      value: dashboardWidgetEventStreamDefinitionToHclTerraform(struct!.eventStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetEventStreamDefinitionList",
    },
    event_timeline_definition: {
      value: dashboardWidgetEventTimelineDefinitionToHclTerraform(struct!.eventTimelineDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetEventTimelineDefinitionList",
    },
    free_text_definition: {
      value: dashboardWidgetFreeTextDefinitionToHclTerraform(struct!.freeTextDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetFreeTextDefinitionList",
    },
    funnel_definition: {
      value: dashboardWidgetFunnelDefinitionToHclTerraform(struct!.funnelDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetFunnelDefinitionList",
    },
    geomap_definition: {
      value: dashboardWidgetGeomapDefinitionToHclTerraform(struct!.geomapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetGeomapDefinitionList",
    },
    group_definition: {
      value: dashboardWidgetGroupDefinitionToHclTerraform(struct!.groupDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetGroupDefinitionList",
    },
    heatmap_definition: {
      value: dashboardWidgetHeatmapDefinitionToHclTerraform(struct!.heatmapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetHeatmapDefinitionList",
    },
    hostmap_definition: {
      value: dashboardWidgetHostmapDefinitionToHclTerraform(struct!.hostmapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetHostmapDefinitionList",
    },
    iframe_definition: {
      value: dashboardWidgetIframeDefinitionToHclTerraform(struct!.iframeDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetIframeDefinitionList",
    },
    image_definition: {
      value: dashboardWidgetImageDefinitionToHclTerraform(struct!.imageDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetImageDefinitionList",
    },
    list_stream_definition: {
      value: dashboardWidgetListStreamDefinitionToHclTerraform(struct!.listStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetListStreamDefinitionList",
    },
    log_stream_definition: {
      value: dashboardWidgetLogStreamDefinitionToHclTerraform(struct!.logStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetLogStreamDefinitionList",
    },
    manage_status_definition: {
      value: dashboardWidgetManageStatusDefinitionToHclTerraform(struct!.manageStatusDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetManageStatusDefinitionList",
    },
    note_definition: {
      value: dashboardWidgetNoteDefinitionToHclTerraform(struct!.noteDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetNoteDefinitionList",
    },
    point_plot_definition: {
      value: dashboardWidgetPointPlotDefinitionToHclTerraform(struct!.pointPlotDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetPointPlotDefinitionList",
    },
    powerpack_definition: {
      value: dashboardWidgetPowerpackDefinitionToHclTerraform(struct!.powerpackDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetPowerpackDefinitionList",
    },
    product_analytics_funnel_definition: {
      value: dashboardWidgetProductAnalyticsFunnelDefinitionToHclTerraform(struct!.productAnalyticsFunnelDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetProductAnalyticsFunnelDefinitionList",
    },
    query_table_definition: {
      value: dashboardWidgetQueryTableDefinitionToHclTerraform(struct!.queryTableDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetQueryTableDefinitionList",
    },
    query_value_definition: {
      value: dashboardWidgetQueryValueDefinitionToHclTerraform(struct!.queryValueDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetQueryValueDefinitionList",
    },
    retention_curve_definition: {
      value: dashboardWidgetRetentionCurveDefinitionToHclTerraform(struct!.retentionCurveDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetRetentionCurveDefinitionList",
    },
    run_workflow_definition: {
      value: dashboardWidgetRunWorkflowDefinitionToHclTerraform(struct!.runWorkflowDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetRunWorkflowDefinitionList",
    },
    sankey_definition: {
      value: dashboardWidgetSankeyDefinitionToHclTerraform(struct!.sankeyDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetSankeyDefinitionList",
    },
    scatterplot_definition: {
      value: dashboardWidgetScatterplotDefinitionToHclTerraform(struct!.scatterplotDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetScatterplotDefinitionList",
    },
    service_level_objective_definition: {
      value: dashboardWidgetServiceLevelObjectiveDefinitionToHclTerraform(struct!.serviceLevelObjectiveDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetServiceLevelObjectiveDefinitionList",
    },
    servicemap_definition: {
      value: dashboardWidgetServicemapDefinitionToHclTerraform(struct!.servicemapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetServicemapDefinitionList",
    },
    slo_list_definition: {
      value: dashboardWidgetSloListDefinitionToHclTerraform(struct!.sloListDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetSloListDefinitionList",
    },
    split_graph_definition: {
      value: dashboardWidgetSplitGraphDefinitionToHclTerraform(struct!.splitGraphDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetSplitGraphDefinitionList",
    },
    sunburst_definition: {
      value: dashboardWidgetSunburstDefinitionToHclTerraform(struct!.sunburstDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetSunburstDefinitionList",
    },
    timeseries_definition: {
      value: dashboardWidgetTimeseriesDefinitionToHclTerraform(struct!.timeseriesDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetTimeseriesDefinitionList",
    },
    toplist_definition: {
      value: dashboardWidgetToplistDefinitionToHclTerraform(struct!.toplistDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetToplistDefinitionList",
    },
    topology_map_definition: {
      value: dashboardWidgetTopologyMapDefinitionToHclTerraform(struct!.topologyMapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetTopologyMapDefinitionList",
    },
    trace_service_definition: {
      value: dashboardWidgetTraceServiceDefinitionToHclTerraform(struct!.traceServiceDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetTraceServiceDefinitionList",
    },
    treemap_definition: {
      value: dashboardWidgetTreemapDefinitionToHclTerraform(struct!.treemapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetTreemapDefinitionList",
    },
    widget_layout: {
      value: dashboardWidgetWidgetLayoutToHclTerraform(struct!.widgetLayout),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWidgetLayoutList",
    },
    wildcard_definition: {
      value: dashboardWidgetWildcardDefinitionToHclTerraform(struct!.wildcardDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetWildcardDefinitionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardWidget | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._alertGraphDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertGraphDefinition = this._alertGraphDefinition?.internalValue;
    }
    if (this._alertValueDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertValueDefinition = this._alertValueDefinition?.internalValue;
    }
    if (this._barChartDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.barChartDefinition = this._barChartDefinition?.internalValue;
    }
    if (this._changeDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.changeDefinition = this._changeDefinition?.internalValue;
    }
    if (this._checkStatusDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.checkStatusDefinition = this._checkStatusDefinition?.internalValue;
    }
    if (this._cohortDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cohortDefinition = this._cohortDefinition?.internalValue;
    }
    if (this._distributionDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.distributionDefinition = this._distributionDefinition?.internalValue;
    }
    if (this._embeddedAppDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.embeddedAppDefinition = this._embeddedAppDefinition?.internalValue;
    }
    if (this._eventStreamDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventStreamDefinition = this._eventStreamDefinition?.internalValue;
    }
    if (this._eventTimelineDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventTimelineDefinition = this._eventTimelineDefinition?.internalValue;
    }
    if (this._freeTextDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.freeTextDefinition = this._freeTextDefinition?.internalValue;
    }
    if (this._funnelDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.funnelDefinition = this._funnelDefinition?.internalValue;
    }
    if (this._geomapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.geomapDefinition = this._geomapDefinition?.internalValue;
    }
    if (this._groupDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupDefinition = this._groupDefinition?.internalValue;
    }
    if (this._heatmapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.heatmapDefinition = this._heatmapDefinition?.internalValue;
    }
    if (this._hostmapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostmapDefinition = this._hostmapDefinition?.internalValue;
    }
    if (this._iframeDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.iframeDefinition = this._iframeDefinition?.internalValue;
    }
    if (this._imageDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageDefinition = this._imageDefinition?.internalValue;
    }
    if (this._listStreamDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.listStreamDefinition = this._listStreamDefinition?.internalValue;
    }
    if (this._logStreamDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logStreamDefinition = this._logStreamDefinition?.internalValue;
    }
    if (this._manageStatusDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.manageStatusDefinition = this._manageStatusDefinition?.internalValue;
    }
    if (this._noteDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.noteDefinition = this._noteDefinition?.internalValue;
    }
    if (this._pointPlotDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.pointPlotDefinition = this._pointPlotDefinition?.internalValue;
    }
    if (this._powerpackDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.powerpackDefinition = this._powerpackDefinition?.internalValue;
    }
    if (this._productAnalyticsFunnelDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.productAnalyticsFunnelDefinition = this._productAnalyticsFunnelDefinition?.internalValue;
    }
    if (this._queryTableDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryTableDefinition = this._queryTableDefinition?.internalValue;
    }
    if (this._queryValueDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryValueDefinition = this._queryValueDefinition?.internalValue;
    }
    if (this._retentionCurveDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.retentionCurveDefinition = this._retentionCurveDefinition?.internalValue;
    }
    if (this._runWorkflowDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.runWorkflowDefinition = this._runWorkflowDefinition?.internalValue;
    }
    if (this._sankeyDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sankeyDefinition = this._sankeyDefinition?.internalValue;
    }
    if (this._scatterplotDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.scatterplotDefinition = this._scatterplotDefinition?.internalValue;
    }
    if (this._serviceLevelObjectiveDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceLevelObjectiveDefinition = this._serviceLevelObjectiveDefinition?.internalValue;
    }
    if (this._servicemapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.servicemapDefinition = this._servicemapDefinition?.internalValue;
    }
    if (this._sloListDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sloListDefinition = this._sloListDefinition?.internalValue;
    }
    if (this._splitGraphDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.splitGraphDefinition = this._splitGraphDefinition?.internalValue;
    }
    if (this._sunburstDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sunburstDefinition = this._sunburstDefinition?.internalValue;
    }
    if (this._timeseriesDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeseriesDefinition = this._timeseriesDefinition?.internalValue;
    }
    if (this._toplistDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.toplistDefinition = this._toplistDefinition?.internalValue;
    }
    if (this._topologyMapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.topologyMapDefinition = this._topologyMapDefinition?.internalValue;
    }
    if (this._traceServiceDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.traceServiceDefinition = this._traceServiceDefinition?.internalValue;
    }
    if (this._treemapDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.treemapDefinition = this._treemapDefinition?.internalValue;
    }
    if (this._widgetLayout?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.widgetLayout = this._widgetLayout?.internalValue;
    }
    if (this._wildcardDefinition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.wildcardDefinition = this._wildcardDefinition?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidget | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._alertGraphDefinition.internalValue = undefined;
      this._alertValueDefinition.internalValue = undefined;
      this._barChartDefinition.internalValue = undefined;
      this._changeDefinition.internalValue = undefined;
      this._checkStatusDefinition.internalValue = undefined;
      this._cohortDefinition.internalValue = undefined;
      this._distributionDefinition.internalValue = undefined;
      this._embeddedAppDefinition.internalValue = undefined;
      this._eventStreamDefinition.internalValue = undefined;
      this._eventTimelineDefinition.internalValue = undefined;
      this._freeTextDefinition.internalValue = undefined;
      this._funnelDefinition.internalValue = undefined;
      this._geomapDefinition.internalValue = undefined;
      this._groupDefinition.internalValue = undefined;
      this._heatmapDefinition.internalValue = undefined;
      this._hostmapDefinition.internalValue = undefined;
      this._iframeDefinition.internalValue = undefined;
      this._imageDefinition.internalValue = undefined;
      this._listStreamDefinition.internalValue = undefined;
      this._logStreamDefinition.internalValue = undefined;
      this._manageStatusDefinition.internalValue = undefined;
      this._noteDefinition.internalValue = undefined;
      this._pointPlotDefinition.internalValue = undefined;
      this._powerpackDefinition.internalValue = undefined;
      this._productAnalyticsFunnelDefinition.internalValue = undefined;
      this._queryTableDefinition.internalValue = undefined;
      this._queryValueDefinition.internalValue = undefined;
      this._retentionCurveDefinition.internalValue = undefined;
      this._runWorkflowDefinition.internalValue = undefined;
      this._sankeyDefinition.internalValue = undefined;
      this._scatterplotDefinition.internalValue = undefined;
      this._serviceLevelObjectiveDefinition.internalValue = undefined;
      this._servicemapDefinition.internalValue = undefined;
      this._sloListDefinition.internalValue = undefined;
      this._splitGraphDefinition.internalValue = undefined;
      this._sunburstDefinition.internalValue = undefined;
      this._timeseriesDefinition.internalValue = undefined;
      this._toplistDefinition.internalValue = undefined;
      this._topologyMapDefinition.internalValue = undefined;
      this._traceServiceDefinition.internalValue = undefined;
      this._treemapDefinition.internalValue = undefined;
      this._widgetLayout.internalValue = undefined;
      this._wildcardDefinition.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._alertGraphDefinition.internalValue = value.alertGraphDefinition;
      this._alertValueDefinition.internalValue = value.alertValueDefinition;
      this._barChartDefinition.internalValue = value.barChartDefinition;
      this._changeDefinition.internalValue = value.changeDefinition;
      this._checkStatusDefinition.internalValue = value.checkStatusDefinition;
      this._cohortDefinition.internalValue = value.cohortDefinition;
      this._distributionDefinition.internalValue = value.distributionDefinition;
      this._embeddedAppDefinition.internalValue = value.embeddedAppDefinition;
      this._eventStreamDefinition.internalValue = value.eventStreamDefinition;
      this._eventTimelineDefinition.internalValue = value.eventTimelineDefinition;
      this._freeTextDefinition.internalValue = value.freeTextDefinition;
      this._funnelDefinition.internalValue = value.funnelDefinition;
      this._geomapDefinition.internalValue = value.geomapDefinition;
      this._groupDefinition.internalValue = value.groupDefinition;
      this._heatmapDefinition.internalValue = value.heatmapDefinition;
      this._hostmapDefinition.internalValue = value.hostmapDefinition;
      this._iframeDefinition.internalValue = value.iframeDefinition;
      this._imageDefinition.internalValue = value.imageDefinition;
      this._listStreamDefinition.internalValue = value.listStreamDefinition;
      this._logStreamDefinition.internalValue = value.logStreamDefinition;
      this._manageStatusDefinition.internalValue = value.manageStatusDefinition;
      this._noteDefinition.internalValue = value.noteDefinition;
      this._pointPlotDefinition.internalValue = value.pointPlotDefinition;
      this._powerpackDefinition.internalValue = value.powerpackDefinition;
      this._productAnalyticsFunnelDefinition.internalValue = value.productAnalyticsFunnelDefinition;
      this._queryTableDefinition.internalValue = value.queryTableDefinition;
      this._queryValueDefinition.internalValue = value.queryValueDefinition;
      this._retentionCurveDefinition.internalValue = value.retentionCurveDefinition;
      this._runWorkflowDefinition.internalValue = value.runWorkflowDefinition;
      this._sankeyDefinition.internalValue = value.sankeyDefinition;
      this._scatterplotDefinition.internalValue = value.scatterplotDefinition;
      this._serviceLevelObjectiveDefinition.internalValue = value.serviceLevelObjectiveDefinition;
      this._servicemapDefinition.internalValue = value.servicemapDefinition;
      this._sloListDefinition.internalValue = value.sloListDefinition;
      this._splitGraphDefinition.internalValue = value.splitGraphDefinition;
      this._sunburstDefinition.internalValue = value.sunburstDefinition;
      this._timeseriesDefinition.internalValue = value.timeseriesDefinition;
      this._toplistDefinition.internalValue = value.toplistDefinition;
      this._topologyMapDefinition.internalValue = value.topologyMapDefinition;
      this._traceServiceDefinition.internalValue = value.traceServiceDefinition;
      this._treemapDefinition.internalValue = value.treemapDefinition;
      this._widgetLayout.internalValue = value.widgetLayout;
      this._wildcardDefinition.internalValue = value.wildcardDefinition;
    }
  }

  // id - computed: true, optional: true, required: false
  private _id?: number; 
  public get id() {
    return this.getNumberAttribute('id');
  }
  public set id(value: number) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // alert_graph_definition - computed: false, optional: true, required: false
  private _alertGraphDefinition = new DashboardWidgetAlertGraphDefinitionOutputReference(this, "alert_graph_definition");
  public get alertGraphDefinition() {
    return this._alertGraphDefinition;
  }
  public putAlertGraphDefinition(value: DashboardWidgetAlertGraphDefinition) {
    this._alertGraphDefinition.internalValue = value;
  }
  public resetAlertGraphDefinition() {
    this._alertGraphDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertGraphDefinitionInput() {
    return this._alertGraphDefinition.internalValue;
  }

  // alert_value_definition - computed: false, optional: true, required: false
  private _alertValueDefinition = new DashboardWidgetAlertValueDefinitionOutputReference(this, "alert_value_definition");
  public get alertValueDefinition() {
    return this._alertValueDefinition;
  }
  public putAlertValueDefinition(value: DashboardWidgetAlertValueDefinition) {
    this._alertValueDefinition.internalValue = value;
  }
  public resetAlertValueDefinition() {
    this._alertValueDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertValueDefinitionInput() {
    return this._alertValueDefinition.internalValue;
  }

  // bar_chart_definition - computed: false, optional: true, required: false
  private _barChartDefinition = new DashboardWidgetBarChartDefinitionOutputReference(this, "bar_chart_definition");
  public get barChartDefinition() {
    return this._barChartDefinition;
  }
  public putBarChartDefinition(value: DashboardWidgetBarChartDefinition) {
    this._barChartDefinition.internalValue = value;
  }
  public resetBarChartDefinition() {
    this._barChartDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get barChartDefinitionInput() {
    return this._barChartDefinition.internalValue;
  }

  // change_definition - computed: false, optional: true, required: false
  private _changeDefinition = new DashboardWidgetChangeDefinitionOutputReference(this, "change_definition");
  public get changeDefinition() {
    return this._changeDefinition;
  }
  public putChangeDefinition(value: DashboardWidgetChangeDefinition) {
    this._changeDefinition.internalValue = value;
  }
  public resetChangeDefinition() {
    this._changeDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get changeDefinitionInput() {
    return this._changeDefinition.internalValue;
  }

  // check_status_definition - computed: false, optional: true, required: false
  private _checkStatusDefinition = new DashboardWidgetCheckStatusDefinitionOutputReference(this, "check_status_definition");
  public get checkStatusDefinition() {
    return this._checkStatusDefinition;
  }
  public putCheckStatusDefinition(value: DashboardWidgetCheckStatusDefinition) {
    this._checkStatusDefinition.internalValue = value;
  }
  public resetCheckStatusDefinition() {
    this._checkStatusDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get checkStatusDefinitionInput() {
    return this._checkStatusDefinition.internalValue;
  }

  // cohort_definition - computed: false, optional: true, required: false
  private _cohortDefinition = new DashboardWidgetCohortDefinitionOutputReference(this, "cohort_definition");
  public get cohortDefinition() {
    return this._cohortDefinition;
  }
  public putCohortDefinition(value: DashboardWidgetCohortDefinition) {
    this._cohortDefinition.internalValue = value;
  }
  public resetCohortDefinition() {
    this._cohortDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cohortDefinitionInput() {
    return this._cohortDefinition.internalValue;
  }

  // distribution_definition - computed: false, optional: true, required: false
  private _distributionDefinition = new DashboardWidgetDistributionDefinitionOutputReference(this, "distribution_definition");
  public get distributionDefinition() {
    return this._distributionDefinition;
  }
  public putDistributionDefinition(value: DashboardWidgetDistributionDefinition) {
    this._distributionDefinition.internalValue = value;
  }
  public resetDistributionDefinition() {
    this._distributionDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get distributionDefinitionInput() {
    return this._distributionDefinition.internalValue;
  }

  // embedded_app_definition - computed: false, optional: true, required: false
  private _embeddedAppDefinition = new DashboardWidgetEmbeddedAppDefinitionOutputReference(this, "embedded_app_definition");
  public get embeddedAppDefinition() {
    return this._embeddedAppDefinition;
  }
  public putEmbeddedAppDefinition(value: DashboardWidgetEmbeddedAppDefinition) {
    this._embeddedAppDefinition.internalValue = value;
  }
  public resetEmbeddedAppDefinition() {
    this._embeddedAppDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get embeddedAppDefinitionInput() {
    return this._embeddedAppDefinition.internalValue;
  }

  // event_stream_definition - computed: false, optional: true, required: false
  private _eventStreamDefinition = new DashboardWidgetEventStreamDefinitionOutputReference(this, "event_stream_definition");
  public get eventStreamDefinition() {
    return this._eventStreamDefinition;
  }
  public putEventStreamDefinition(value: DashboardWidgetEventStreamDefinition) {
    this._eventStreamDefinition.internalValue = value;
  }
  public resetEventStreamDefinition() {
    this._eventStreamDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventStreamDefinitionInput() {
    return this._eventStreamDefinition.internalValue;
  }

  // event_timeline_definition - computed: false, optional: true, required: false
  private _eventTimelineDefinition = new DashboardWidgetEventTimelineDefinitionOutputReference(this, "event_timeline_definition");
  public get eventTimelineDefinition() {
    return this._eventTimelineDefinition;
  }
  public putEventTimelineDefinition(value: DashboardWidgetEventTimelineDefinition) {
    this._eventTimelineDefinition.internalValue = value;
  }
  public resetEventTimelineDefinition() {
    this._eventTimelineDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTimelineDefinitionInput() {
    return this._eventTimelineDefinition.internalValue;
  }

  // free_text_definition - computed: false, optional: true, required: false
  private _freeTextDefinition = new DashboardWidgetFreeTextDefinitionOutputReference(this, "free_text_definition");
  public get freeTextDefinition() {
    return this._freeTextDefinition;
  }
  public putFreeTextDefinition(value: DashboardWidgetFreeTextDefinition) {
    this._freeTextDefinition.internalValue = value;
  }
  public resetFreeTextDefinition() {
    this._freeTextDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get freeTextDefinitionInput() {
    return this._freeTextDefinition.internalValue;
  }

  // funnel_definition - computed: false, optional: true, required: false
  private _funnelDefinition = new DashboardWidgetFunnelDefinitionOutputReference(this, "funnel_definition");
  public get funnelDefinition() {
    return this._funnelDefinition;
  }
  public putFunnelDefinition(value: DashboardWidgetFunnelDefinition) {
    this._funnelDefinition.internalValue = value;
  }
  public resetFunnelDefinition() {
    this._funnelDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get funnelDefinitionInput() {
    return this._funnelDefinition.internalValue;
  }

  // geomap_definition - computed: false, optional: true, required: false
  private _geomapDefinition = new DashboardWidgetGeomapDefinitionOutputReference(this, "geomap_definition");
  public get geomapDefinition() {
    return this._geomapDefinition;
  }
  public putGeomapDefinition(value: DashboardWidgetGeomapDefinition) {
    this._geomapDefinition.internalValue = value;
  }
  public resetGeomapDefinition() {
    this._geomapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get geomapDefinitionInput() {
    return this._geomapDefinition.internalValue;
  }

  // group_definition - computed: false, optional: true, required: false
  private _groupDefinition = new DashboardWidgetGroupDefinitionOutputReference(this, "group_definition");
  public get groupDefinition() {
    return this._groupDefinition;
  }
  public putGroupDefinition(value: DashboardWidgetGroupDefinition) {
    this._groupDefinition.internalValue = value;
  }
  public resetGroupDefinition() {
    this._groupDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupDefinitionInput() {
    return this._groupDefinition.internalValue;
  }

  // heatmap_definition - computed: false, optional: true, required: false
  private _heatmapDefinition = new DashboardWidgetHeatmapDefinitionOutputReference(this, "heatmap_definition");
  public get heatmapDefinition() {
    return this._heatmapDefinition;
  }
  public putHeatmapDefinition(value: DashboardWidgetHeatmapDefinition) {
    this._heatmapDefinition.internalValue = value;
  }
  public resetHeatmapDefinition() {
    this._heatmapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get heatmapDefinitionInput() {
    return this._heatmapDefinition.internalValue;
  }

  // hostmap_definition - computed: false, optional: true, required: false
  private _hostmapDefinition = new DashboardWidgetHostmapDefinitionOutputReference(this, "hostmap_definition");
  public get hostmapDefinition() {
    return this._hostmapDefinition;
  }
  public putHostmapDefinition(value: DashboardWidgetHostmapDefinition) {
    this._hostmapDefinition.internalValue = value;
  }
  public resetHostmapDefinition() {
    this._hostmapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostmapDefinitionInput() {
    return this._hostmapDefinition.internalValue;
  }

  // iframe_definition - computed: false, optional: true, required: false
  private _iframeDefinition = new DashboardWidgetIframeDefinitionOutputReference(this, "iframe_definition");
  public get iframeDefinition() {
    return this._iframeDefinition;
  }
  public putIframeDefinition(value: DashboardWidgetIframeDefinition) {
    this._iframeDefinition.internalValue = value;
  }
  public resetIframeDefinition() {
    this._iframeDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get iframeDefinitionInput() {
    return this._iframeDefinition.internalValue;
  }

  // image_definition - computed: false, optional: true, required: false
  private _imageDefinition = new DashboardWidgetImageDefinitionOutputReference(this, "image_definition");
  public get imageDefinition() {
    return this._imageDefinition;
  }
  public putImageDefinition(value: DashboardWidgetImageDefinition) {
    this._imageDefinition.internalValue = value;
  }
  public resetImageDefinition() {
    this._imageDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageDefinitionInput() {
    return this._imageDefinition.internalValue;
  }

  // list_stream_definition - computed: false, optional: true, required: false
  private _listStreamDefinition = new DashboardWidgetListStreamDefinitionOutputReference(this, "list_stream_definition");
  public get listStreamDefinition() {
    return this._listStreamDefinition;
  }
  public putListStreamDefinition(value: DashboardWidgetListStreamDefinition) {
    this._listStreamDefinition.internalValue = value;
  }
  public resetListStreamDefinition() {
    this._listStreamDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get listStreamDefinitionInput() {
    return this._listStreamDefinition.internalValue;
  }

  // log_stream_definition - computed: false, optional: true, required: false
  private _logStreamDefinition = new DashboardWidgetLogStreamDefinitionOutputReference(this, "log_stream_definition");
  public get logStreamDefinition() {
    return this._logStreamDefinition;
  }
  public putLogStreamDefinition(value: DashboardWidgetLogStreamDefinition) {
    this._logStreamDefinition.internalValue = value;
  }
  public resetLogStreamDefinition() {
    this._logStreamDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logStreamDefinitionInput() {
    return this._logStreamDefinition.internalValue;
  }

  // manage_status_definition - computed: false, optional: true, required: false
  private _manageStatusDefinition = new DashboardWidgetManageStatusDefinitionOutputReference(this, "manage_status_definition");
  public get manageStatusDefinition() {
    return this._manageStatusDefinition;
  }
  public putManageStatusDefinition(value: DashboardWidgetManageStatusDefinition) {
    this._manageStatusDefinition.internalValue = value;
  }
  public resetManageStatusDefinition() {
    this._manageStatusDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get manageStatusDefinitionInput() {
    return this._manageStatusDefinition.internalValue;
  }

  // note_definition - computed: false, optional: true, required: false
  private _noteDefinition = new DashboardWidgetNoteDefinitionOutputReference(this, "note_definition");
  public get noteDefinition() {
    return this._noteDefinition;
  }
  public putNoteDefinition(value: DashboardWidgetNoteDefinition) {
    this._noteDefinition.internalValue = value;
  }
  public resetNoteDefinition() {
    this._noteDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noteDefinitionInput() {
    return this._noteDefinition.internalValue;
  }

  // point_plot_definition - computed: false, optional: true, required: false
  private _pointPlotDefinition = new DashboardWidgetPointPlotDefinitionOutputReference(this, "point_plot_definition");
  public get pointPlotDefinition() {
    return this._pointPlotDefinition;
  }
  public putPointPlotDefinition(value: DashboardWidgetPointPlotDefinition) {
    this._pointPlotDefinition.internalValue = value;
  }
  public resetPointPlotDefinition() {
    this._pointPlotDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pointPlotDefinitionInput() {
    return this._pointPlotDefinition.internalValue;
  }

  // powerpack_definition - computed: false, optional: true, required: false
  private _powerpackDefinition = new DashboardWidgetPowerpackDefinitionOutputReference(this, "powerpack_definition");
  public get powerpackDefinition() {
    return this._powerpackDefinition;
  }
  public putPowerpackDefinition(value: DashboardWidgetPowerpackDefinition) {
    this._powerpackDefinition.internalValue = value;
  }
  public resetPowerpackDefinition() {
    this._powerpackDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get powerpackDefinitionInput() {
    return this._powerpackDefinition.internalValue;
  }

  // product_analytics_funnel_definition - computed: false, optional: true, required: false
  private _productAnalyticsFunnelDefinition = new DashboardWidgetProductAnalyticsFunnelDefinitionOutputReference(this, "product_analytics_funnel_definition");
  public get productAnalyticsFunnelDefinition() {
    return this._productAnalyticsFunnelDefinition;
  }
  public putProductAnalyticsFunnelDefinition(value: DashboardWidgetProductAnalyticsFunnelDefinition) {
    this._productAnalyticsFunnelDefinition.internalValue = value;
  }
  public resetProductAnalyticsFunnelDefinition() {
    this._productAnalyticsFunnelDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get productAnalyticsFunnelDefinitionInput() {
    return this._productAnalyticsFunnelDefinition.internalValue;
  }

  // query_table_definition - computed: false, optional: true, required: false
  private _queryTableDefinition = new DashboardWidgetQueryTableDefinitionOutputReference(this, "query_table_definition");
  public get queryTableDefinition() {
    return this._queryTableDefinition;
  }
  public putQueryTableDefinition(value: DashboardWidgetQueryTableDefinition) {
    this._queryTableDefinition.internalValue = value;
  }
  public resetQueryTableDefinition() {
    this._queryTableDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryTableDefinitionInput() {
    return this._queryTableDefinition.internalValue;
  }

  // query_value_definition - computed: false, optional: true, required: false
  private _queryValueDefinition = new DashboardWidgetQueryValueDefinitionOutputReference(this, "query_value_definition");
  public get queryValueDefinition() {
    return this._queryValueDefinition;
  }
  public putQueryValueDefinition(value: DashboardWidgetQueryValueDefinition) {
    this._queryValueDefinition.internalValue = value;
  }
  public resetQueryValueDefinition() {
    this._queryValueDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryValueDefinitionInput() {
    return this._queryValueDefinition.internalValue;
  }

  // retention_curve_definition - computed: false, optional: true, required: false
  private _retentionCurveDefinition = new DashboardWidgetRetentionCurveDefinitionOutputReference(this, "retention_curve_definition");
  public get retentionCurveDefinition() {
    return this._retentionCurveDefinition;
  }
  public putRetentionCurveDefinition(value: DashboardWidgetRetentionCurveDefinition) {
    this._retentionCurveDefinition.internalValue = value;
  }
  public resetRetentionCurveDefinition() {
    this._retentionCurveDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get retentionCurveDefinitionInput() {
    return this._retentionCurveDefinition.internalValue;
  }

  // run_workflow_definition - computed: false, optional: true, required: false
  private _runWorkflowDefinition = new DashboardWidgetRunWorkflowDefinitionOutputReference(this, "run_workflow_definition");
  public get runWorkflowDefinition() {
    return this._runWorkflowDefinition;
  }
  public putRunWorkflowDefinition(value: DashboardWidgetRunWorkflowDefinition) {
    this._runWorkflowDefinition.internalValue = value;
  }
  public resetRunWorkflowDefinition() {
    this._runWorkflowDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runWorkflowDefinitionInput() {
    return this._runWorkflowDefinition.internalValue;
  }

  // sankey_definition - computed: false, optional: true, required: false
  private _sankeyDefinition = new DashboardWidgetSankeyDefinitionOutputReference(this, "sankey_definition");
  public get sankeyDefinition() {
    return this._sankeyDefinition;
  }
  public putSankeyDefinition(value: DashboardWidgetSankeyDefinition) {
    this._sankeyDefinition.internalValue = value;
  }
  public resetSankeyDefinition() {
    this._sankeyDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sankeyDefinitionInput() {
    return this._sankeyDefinition.internalValue;
  }

  // scatterplot_definition - computed: false, optional: true, required: false
  private _scatterplotDefinition = new DashboardWidgetScatterplotDefinitionOutputReference(this, "scatterplot_definition");
  public get scatterplotDefinition() {
    return this._scatterplotDefinition;
  }
  public putScatterplotDefinition(value: DashboardWidgetScatterplotDefinition) {
    this._scatterplotDefinition.internalValue = value;
  }
  public resetScatterplotDefinition() {
    this._scatterplotDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scatterplotDefinitionInput() {
    return this._scatterplotDefinition.internalValue;
  }

  // service_level_objective_definition - computed: false, optional: true, required: false
  private _serviceLevelObjectiveDefinition = new DashboardWidgetServiceLevelObjectiveDefinitionOutputReference(this, "service_level_objective_definition");
  public get serviceLevelObjectiveDefinition() {
    return this._serviceLevelObjectiveDefinition;
  }
  public putServiceLevelObjectiveDefinition(value: DashboardWidgetServiceLevelObjectiveDefinition) {
    this._serviceLevelObjectiveDefinition.internalValue = value;
  }
  public resetServiceLevelObjectiveDefinition() {
    this._serviceLevelObjectiveDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceLevelObjectiveDefinitionInput() {
    return this._serviceLevelObjectiveDefinition.internalValue;
  }

  // servicemap_definition - computed: false, optional: true, required: false
  private _servicemapDefinition = new DashboardWidgetServicemapDefinitionOutputReference(this, "servicemap_definition");
  public get servicemapDefinition() {
    return this._servicemapDefinition;
  }
  public putServicemapDefinition(value: DashboardWidgetServicemapDefinition) {
    this._servicemapDefinition.internalValue = value;
  }
  public resetServicemapDefinition() {
    this._servicemapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get servicemapDefinitionInput() {
    return this._servicemapDefinition.internalValue;
  }

  // slo_list_definition - computed: false, optional: true, required: false
  private _sloListDefinition = new DashboardWidgetSloListDefinitionOutputReference(this, "slo_list_definition");
  public get sloListDefinition() {
    return this._sloListDefinition;
  }
  public putSloListDefinition(value: DashboardWidgetSloListDefinition) {
    this._sloListDefinition.internalValue = value;
  }
  public resetSloListDefinition() {
    this._sloListDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sloListDefinitionInput() {
    return this._sloListDefinition.internalValue;
  }

  // split_graph_definition - computed: false, optional: true, required: false
  private _splitGraphDefinition = new DashboardWidgetSplitGraphDefinitionOutputReference(this, "split_graph_definition");
  public get splitGraphDefinition() {
    return this._splitGraphDefinition;
  }
  public putSplitGraphDefinition(value: DashboardWidgetSplitGraphDefinition) {
    this._splitGraphDefinition.internalValue = value;
  }
  public resetSplitGraphDefinition() {
    this._splitGraphDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get splitGraphDefinitionInput() {
    return this._splitGraphDefinition.internalValue;
  }

  // sunburst_definition - computed: false, optional: true, required: false
  private _sunburstDefinition = new DashboardWidgetSunburstDefinitionOutputReference(this, "sunburst_definition");
  public get sunburstDefinition() {
    return this._sunburstDefinition;
  }
  public putSunburstDefinition(value: DashboardWidgetSunburstDefinition) {
    this._sunburstDefinition.internalValue = value;
  }
  public resetSunburstDefinition() {
    this._sunburstDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sunburstDefinitionInput() {
    return this._sunburstDefinition.internalValue;
  }

  // timeseries_definition - computed: false, optional: true, required: false
  private _timeseriesDefinition = new DashboardWidgetTimeseriesDefinitionOutputReference(this, "timeseries_definition");
  public get timeseriesDefinition() {
    return this._timeseriesDefinition;
  }
  public putTimeseriesDefinition(value: DashboardWidgetTimeseriesDefinition) {
    this._timeseriesDefinition.internalValue = value;
  }
  public resetTimeseriesDefinition() {
    this._timeseriesDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeseriesDefinitionInput() {
    return this._timeseriesDefinition.internalValue;
  }

  // toplist_definition - computed: false, optional: true, required: false
  private _toplistDefinition = new DashboardWidgetToplistDefinitionOutputReference(this, "toplist_definition");
  public get toplistDefinition() {
    return this._toplistDefinition;
  }
  public putToplistDefinition(value: DashboardWidgetToplistDefinition) {
    this._toplistDefinition.internalValue = value;
  }
  public resetToplistDefinition() {
    this._toplistDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get toplistDefinitionInput() {
    return this._toplistDefinition.internalValue;
  }

  // topology_map_definition - computed: false, optional: true, required: false
  private _topologyMapDefinition = new DashboardWidgetTopologyMapDefinitionOutputReference(this, "topology_map_definition");
  public get topologyMapDefinition() {
    return this._topologyMapDefinition;
  }
  public putTopologyMapDefinition(value: DashboardWidgetTopologyMapDefinition) {
    this._topologyMapDefinition.internalValue = value;
  }
  public resetTopologyMapDefinition() {
    this._topologyMapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get topologyMapDefinitionInput() {
    return this._topologyMapDefinition.internalValue;
  }

  // trace_service_definition - computed: false, optional: true, required: false
  private _traceServiceDefinition = new DashboardWidgetTraceServiceDefinitionOutputReference(this, "trace_service_definition");
  public get traceServiceDefinition() {
    return this._traceServiceDefinition;
  }
  public putTraceServiceDefinition(value: DashboardWidgetTraceServiceDefinition) {
    this._traceServiceDefinition.internalValue = value;
  }
  public resetTraceServiceDefinition() {
    this._traceServiceDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get traceServiceDefinitionInput() {
    return this._traceServiceDefinition.internalValue;
  }

  // treemap_definition - computed: false, optional: true, required: false
  private _treemapDefinition = new DashboardWidgetTreemapDefinitionOutputReference(this, "treemap_definition");
  public get treemapDefinition() {
    return this._treemapDefinition;
  }
  public putTreemapDefinition(value: DashboardWidgetTreemapDefinition) {
    this._treemapDefinition.internalValue = value;
  }
  public resetTreemapDefinition() {
    this._treemapDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get treemapDefinitionInput() {
    return this._treemapDefinition.internalValue;
  }

  // widget_layout - computed: false, optional: true, required: false
  private _widgetLayout = new DashboardWidgetWidgetLayoutOutputReference(this, "widget_layout");
  public get widgetLayout() {
    return this._widgetLayout;
  }
  public putWidgetLayout(value: DashboardWidgetWidgetLayout) {
    this._widgetLayout.internalValue = value;
  }
  public resetWidgetLayout() {
    this._widgetLayout.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get widgetLayoutInput() {
    return this._widgetLayout.internalValue;
  }

  // wildcard_definition - computed: false, optional: true, required: false
  private _wildcardDefinition = new DashboardWidgetWildcardDefinitionOutputReference(this, "wildcard_definition");
  public get wildcardDefinition() {
    return this._wildcardDefinition;
  }
  public putWildcardDefinition(value: DashboardWidgetWildcardDefinition) {
    this._wildcardDefinition.internalValue = value;
  }
  public resetWildcardDefinition() {
    this._wildcardDefinition.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get wildcardDefinitionInput() {
    return this._wildcardDefinition.internalValue;
  }
}

export class DashboardWidgetList extends cdktn.ComplexList {
  public internalValue? : DashboardWidget[] | cdktn.IResolvable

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
  public get(index: number): DashboardWidgetOutputReference {
    return new DashboardWidgetOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
