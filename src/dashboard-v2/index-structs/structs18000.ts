/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { DashboardV2WidgetWildcardDefinitionTimeFixed,
dashboardV2WidgetWildcardDefinitionTimeFixedToTerraform,
dashboardV2WidgetWildcardDefinitionTimeFixedToHclTerraform,
DashboardV2WidgetWildcardDefinitionTimeFixedOutputReference,
DashboardV2WidgetWildcardDefinitionTimeLive,
dashboardV2WidgetWildcardDefinitionTimeLiveToTerraform,
dashboardV2WidgetWildcardDefinitionTimeLiveToHclTerraform,
DashboardV2WidgetWildcardDefinitionTimeLiveOutputReference,
DashboardV2WidgetWildcardDefinitionRequest,
dashboardV2WidgetWildcardDefinitionRequestToTerraform,
dashboardV2WidgetWildcardDefinitionRequestToHclTerraform,
DashboardV2WidgetWildcardDefinitionRequestList,
DashboardV2WidgetWildcardDefinitionSpecification,
dashboardV2WidgetWildcardDefinitionSpecificationToTerraform,
dashboardV2WidgetWildcardDefinitionSpecificationToHclTerraform,
DashboardV2WidgetWildcardDefinitionSpecificationOutputReference } from './structs17600';
import { DashboardV2WidgetWildcardDefinitionCustomLink,
dashboardV2WidgetWildcardDefinitionCustomLinkToTerraform,
dashboardV2WidgetWildcardDefinitionCustomLinkToHclTerraform,
DashboardV2WidgetWildcardDefinitionCustomLinkList,
DashboardV2WidgetTreemapDefinition,
dashboardV2WidgetTreemapDefinitionToTerraform,
dashboardV2WidgetTreemapDefinitionToHclTerraform,
DashboardV2WidgetTreemapDefinitionOutputReference,
DashboardV2WidgetWidgetLayout,
dashboardV2WidgetWidgetLayoutToTerraform,
dashboardV2WidgetWidgetLayoutToHclTerraform,
DashboardV2WidgetWidgetLayoutOutputReference } from './structs17200';
import { DashboardV2WidgetAlertGraphDefinition,
dashboardV2WidgetAlertGraphDefinitionToTerraform,
dashboardV2WidgetAlertGraphDefinitionToHclTerraform,
DashboardV2WidgetAlertGraphDefinitionOutputReference,
DashboardV2WidgetAlertValueDefinition,
dashboardV2WidgetAlertValueDefinitionToTerraform,
dashboardV2WidgetAlertValueDefinitionToHclTerraform,
DashboardV2WidgetAlertValueDefinitionOutputReference,
DashboardV2WidgetBarChartDefinition,
dashboardV2WidgetBarChartDefinitionToTerraform,
dashboardV2WidgetBarChartDefinitionToHclTerraform,
DashboardV2WidgetBarChartDefinitionOutputReference } from './structs0';
import { DashboardV2WidgetChangeDefinition,
dashboardV2WidgetChangeDefinitionToTerraform,
dashboardV2WidgetChangeDefinitionToHclTerraform,
DashboardV2WidgetChangeDefinitionOutputReference,
DashboardV2WidgetCheckStatusDefinition,
dashboardV2WidgetCheckStatusDefinitionToTerraform,
dashboardV2WidgetCheckStatusDefinitionToHclTerraform,
DashboardV2WidgetCheckStatusDefinitionOutputReference } from './structs400';
import { DashboardV2WidgetCohortDefinition,
dashboardV2WidgetCohortDefinitionToTerraform,
dashboardV2WidgetCohortDefinitionToHclTerraform,
DashboardV2WidgetCohortDefinitionOutputReference,
DashboardV2WidgetDistributionDefinition,
dashboardV2WidgetDistributionDefinitionToTerraform,
dashboardV2WidgetDistributionDefinitionToHclTerraform,
DashboardV2WidgetDistributionDefinitionOutputReference } from './structs800';
import { DashboardV2WidgetEmbeddedAppDefinition,
dashboardV2WidgetEmbeddedAppDefinitionToTerraform,
dashboardV2WidgetEmbeddedAppDefinitionToHclTerraform,
DashboardV2WidgetEmbeddedAppDefinitionOutputReference,
DashboardV2WidgetEventStreamDefinition,
dashboardV2WidgetEventStreamDefinitionToTerraform,
dashboardV2WidgetEventStreamDefinitionToHclTerraform,
DashboardV2WidgetEventStreamDefinitionOutputReference,
DashboardV2WidgetEventTimelineDefinition,
dashboardV2WidgetEventTimelineDefinitionToTerraform,
dashboardV2WidgetEventTimelineDefinitionToHclTerraform,
DashboardV2WidgetEventTimelineDefinitionOutputReference,
DashboardV2WidgetFreeTextDefinition,
dashboardV2WidgetFreeTextDefinitionToTerraform,
dashboardV2WidgetFreeTextDefinitionToHclTerraform,
DashboardV2WidgetFreeTextDefinitionOutputReference,
DashboardV2WidgetFunnelDefinition,
dashboardV2WidgetFunnelDefinitionToTerraform,
dashboardV2WidgetFunnelDefinitionToHclTerraform,
DashboardV2WidgetFunnelDefinitionOutputReference,
DashboardV2WidgetGeomapDefinition,
dashboardV2WidgetGeomapDefinitionToTerraform,
dashboardV2WidgetGeomapDefinitionToHclTerraform,
DashboardV2WidgetGeomapDefinitionOutputReference } from './structs1200';
import { DashboardV2WidgetGroupDefinition,
dashboardV2WidgetGroupDefinitionToTerraform,
dashboardV2WidgetGroupDefinitionToHclTerraform,
DashboardV2WidgetGroupDefinitionOutputReference } from './structs8400';
import { DashboardV2WidgetHeatmapDefinition,
dashboardV2WidgetHeatmapDefinitionToTerraform,
dashboardV2WidgetHeatmapDefinitionToHclTerraform,
DashboardV2WidgetHeatmapDefinitionOutputReference } from './structs8800';
import { DashboardV2WidgetHostmapDefinition,
dashboardV2WidgetHostmapDefinitionToTerraform,
dashboardV2WidgetHostmapDefinitionToHclTerraform,
DashboardV2WidgetHostmapDefinitionOutputReference,
DashboardV2WidgetIframeDefinition,
dashboardV2WidgetIframeDefinitionToTerraform,
dashboardV2WidgetIframeDefinitionToHclTerraform,
DashboardV2WidgetIframeDefinitionOutputReference,
DashboardV2WidgetImageDefinition,
dashboardV2WidgetImageDefinitionToTerraform,
dashboardV2WidgetImageDefinitionToHclTerraform,
DashboardV2WidgetImageDefinitionOutputReference,
DashboardV2WidgetListStreamDefinition,
dashboardV2WidgetListStreamDefinitionToTerraform,
dashboardV2WidgetListStreamDefinitionToHclTerraform,
DashboardV2WidgetListStreamDefinitionOutputReference,
DashboardV2WidgetLogStreamDefinition,
dashboardV2WidgetLogStreamDefinitionToTerraform,
dashboardV2WidgetLogStreamDefinitionToHclTerraform,
DashboardV2WidgetLogStreamDefinitionOutputReference,
DashboardV2WidgetManageStatusDefinition,
dashboardV2WidgetManageStatusDefinitionToTerraform,
dashboardV2WidgetManageStatusDefinitionToHclTerraform,
DashboardV2WidgetManageStatusDefinitionOutputReference,
DashboardV2WidgetNoteDefinition,
dashboardV2WidgetNoteDefinitionToTerraform,
dashboardV2WidgetNoteDefinitionToHclTerraform,
DashboardV2WidgetNoteDefinitionOutputReference,
DashboardV2WidgetPointPlotDefinition,
dashboardV2WidgetPointPlotDefinitionToTerraform,
dashboardV2WidgetPointPlotDefinitionToHclTerraform,
DashboardV2WidgetPointPlotDefinitionOutputReference,
DashboardV2WidgetPowerpackDefinition,
dashboardV2WidgetPowerpackDefinitionToTerraform,
dashboardV2WidgetPowerpackDefinitionToHclTerraform,
DashboardV2WidgetPowerpackDefinitionOutputReference } from './structs10000';
import { DashboardV2WidgetProductAnalyticsFunnelDefinition,
dashboardV2WidgetProductAnalyticsFunnelDefinitionToTerraform,
dashboardV2WidgetProductAnalyticsFunnelDefinitionToHclTerraform,
DashboardV2WidgetProductAnalyticsFunnelDefinitionOutputReference } from './structs10400';
import { DashboardV2WidgetQueryTableDefinition,
dashboardV2WidgetQueryTableDefinitionToTerraform,
dashboardV2WidgetQueryTableDefinitionToHclTerraform,
DashboardV2WidgetQueryTableDefinitionOutputReference,
DashboardV2WidgetQueryValueDefinition,
dashboardV2WidgetQueryValueDefinitionToTerraform,
dashboardV2WidgetQueryValueDefinitionToHclTerraform,
DashboardV2WidgetQueryValueDefinitionOutputReference } from './structs10800';
import { DashboardV2WidgetRetentionCurveDefinition,
dashboardV2WidgetRetentionCurveDefinitionToTerraform,
dashboardV2WidgetRetentionCurveDefinitionToHclTerraform,
DashboardV2WidgetRetentionCurveDefinitionOutputReference,
DashboardV2WidgetRunWorkflowDefinition,
dashboardV2WidgetRunWorkflowDefinitionToTerraform,
dashboardV2WidgetRunWorkflowDefinitionToHclTerraform,
DashboardV2WidgetRunWorkflowDefinitionOutputReference,
DashboardV2WidgetSankeyDefinition,
dashboardV2WidgetSankeyDefinitionToTerraform,
dashboardV2WidgetSankeyDefinitionToHclTerraform,
DashboardV2WidgetSankeyDefinitionOutputReference } from './structs11200';
import { DashboardV2WidgetScatterplotDefinition,
dashboardV2WidgetScatterplotDefinitionToTerraform,
dashboardV2WidgetScatterplotDefinitionToHclTerraform,
DashboardV2WidgetScatterplotDefinitionOutputReference,
DashboardV2WidgetServiceLevelObjectiveDefinition,
dashboardV2WidgetServiceLevelObjectiveDefinitionToTerraform,
dashboardV2WidgetServiceLevelObjectiveDefinitionToHclTerraform,
DashboardV2WidgetServiceLevelObjectiveDefinitionOutputReference,
DashboardV2WidgetServicemapDefinition,
dashboardV2WidgetServicemapDefinitionToTerraform,
dashboardV2WidgetServicemapDefinitionToHclTerraform,
DashboardV2WidgetServicemapDefinitionOutputReference,
DashboardV2WidgetSloListDefinition,
dashboardV2WidgetSloListDefinitionToTerraform,
dashboardV2WidgetSloListDefinitionToHclTerraform,
DashboardV2WidgetSloListDefinitionOutputReference } from './structs12000';
import { DashboardV2WidgetSplitGraphDefinition,
dashboardV2WidgetSplitGraphDefinitionToTerraform,
dashboardV2WidgetSplitGraphDefinitionToHclTerraform,
DashboardV2WidgetSplitGraphDefinitionOutputReference } from './structs15600';
import { DashboardV2WidgetSunburstDefinition,
dashboardV2WidgetSunburstDefinitionToTerraform,
dashboardV2WidgetSunburstDefinitionToHclTerraform,
DashboardV2WidgetSunburstDefinitionOutputReference } from './structs16000';
import { DashboardV2WidgetTimeseriesDefinition,
dashboardV2WidgetTimeseriesDefinitionToTerraform,
dashboardV2WidgetTimeseriesDefinitionToHclTerraform,
DashboardV2WidgetTimeseriesDefinitionOutputReference } from './structs16400';
import { DashboardV2WidgetToplistDefinition,
dashboardV2WidgetToplistDefinitionToTerraform,
dashboardV2WidgetToplistDefinitionToHclTerraform,
DashboardV2WidgetToplistDefinitionOutputReference,
DashboardV2WidgetTopologyMapDefinition,
dashboardV2WidgetTopologyMapDefinitionToTerraform,
dashboardV2WidgetTopologyMapDefinitionToHclTerraform,
DashboardV2WidgetTopologyMapDefinitionOutputReference,
DashboardV2WidgetTraceServiceDefinition,
dashboardV2WidgetTraceServiceDefinitionToTerraform,
dashboardV2WidgetTraceServiceDefinitionToHclTerraform,
DashboardV2WidgetTraceServiceDefinitionOutputReference } from './structs16800';
export interface DashboardV2WidgetWildcardDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetWildcardDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetWildcardDefinitionTimeLive;
}

export function dashboardV2WidgetWildcardDefinitionTimeToTerraform(struct?: DashboardV2WidgetWildcardDefinitionTimeOutputReference | DashboardV2WidgetWildcardDefinitionTime): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fixed: dashboardV2WidgetWildcardDefinitionTimeFixedToTerraform(struct!.fixed),
    live: dashboardV2WidgetWildcardDefinitionTimeLiveToTerraform(struct!.live),
  }
}


export function dashboardV2WidgetWildcardDefinitionTimeToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionTimeOutputReference | DashboardV2WidgetWildcardDefinitionTime): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fixed: {
      value: dashboardV2WidgetWildcardDefinitionTimeFixedToHclTerraform(struct!.fixed),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionTimeFixedList",
    },
    live: {
      value: dashboardV2WidgetWildcardDefinitionTimeLiveToHclTerraform(struct!.live),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionTimeLiveList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetWildcardDefinitionTimeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetWildcardDefinitionTime | undefined {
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

  public set internalValue(value: DashboardV2WidgetWildcardDefinitionTime | undefined) {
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
  private _fixed = new DashboardV2WidgetWildcardDefinitionTimeFixedOutputReference(this, "fixed");
  public get fixed() {
    return this._fixed;
  }
  public putFixed(value: DashboardV2WidgetWildcardDefinitionTimeFixed) {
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
  private _live = new DashboardV2WidgetWildcardDefinitionTimeLiveOutputReference(this, "live");
  public get live() {
    return this._live;
  }
  public putLive(value: DashboardV2WidgetWildcardDefinitionTimeLive) {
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
export interface DashboardV2WidgetWildcardDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom_link DashboardV2#custom_link}
  */
  readonly customLink?: DashboardV2WidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetWildcardDefinitionRequest[] | cdktn.IResolvable;
  /**
  * specification block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#specification DashboardV2#specification}
  */
  readonly specification?: DashboardV2WidgetWildcardDefinitionSpecification;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetWildcardDefinitionTime;
}

export function dashboardV2WidgetWildcardDefinitionToTerraform(struct?: DashboardV2WidgetWildcardDefinitionOutputReference | DashboardV2WidgetWildcardDefinition): any {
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
    custom_link: cdktn.listMapper(dashboardV2WidgetWildcardDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(dashboardV2WidgetWildcardDefinitionRequestToTerraform, true)(struct!.request),
    specification: dashboardV2WidgetWildcardDefinitionSpecificationToTerraform(struct!.specification),
    time: dashboardV2WidgetWildcardDefinitionTimeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetWildcardDefinitionToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionOutputReference | DashboardV2WidgetWildcardDefinition): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetWildcardDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionCustomLinkList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardV2WidgetWildcardDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionRequestList",
    },
    specification: {
      value: dashboardV2WidgetWildcardDefinitionSpecificationToHclTerraform(struct!.specification),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionSpecificationList",
    },
    time: {
      value: dashboardV2WidgetWildcardDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionTimeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetWildcardDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetWildcardDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetWildcardDefinition | undefined) {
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
  private _customLink = new DashboardV2WidgetWildcardDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardV2WidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable) {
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
  private _request = new DashboardV2WidgetWildcardDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetWildcardDefinitionRequest[] | cdktn.IResolvable) {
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
  private _specification = new DashboardV2WidgetWildcardDefinitionSpecificationOutputReference(this, "specification");
  public get specification() {
    return this._specification;
  }
  public putSpecification(value: DashboardV2WidgetWildcardDefinitionSpecification) {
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
  private _time = new DashboardV2WidgetWildcardDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetWildcardDefinitionTime) {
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
export interface DashboardV2Widget {
  /**
  * The ID of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#id DashboardV2#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: number;
  /**
  * alert_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alert_graph_definition DashboardV2#alert_graph_definition}
  */
  readonly alertGraphDefinition?: DashboardV2WidgetAlertGraphDefinition;
  /**
  * alert_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alert_value_definition DashboardV2#alert_value_definition}
  */
  readonly alertValueDefinition?: DashboardV2WidgetAlertValueDefinition;
  /**
  * bar_chart_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#bar_chart_definition DashboardV2#bar_chart_definition}
  */
  readonly barChartDefinition?: DashboardV2WidgetBarChartDefinition;
  /**
  * change_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#change_definition DashboardV2#change_definition}
  */
  readonly changeDefinition?: DashboardV2WidgetChangeDefinition;
  /**
  * check_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#check_status_definition DashboardV2#check_status_definition}
  */
  readonly checkStatusDefinition?: DashboardV2WidgetCheckStatusDefinition;
  /**
  * cohort_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cohort_definition DashboardV2#cohort_definition}
  */
  readonly cohortDefinition?: DashboardV2WidgetCohortDefinition;
  /**
  * distribution_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#distribution_definition DashboardV2#distribution_definition}
  */
  readonly distributionDefinition?: DashboardV2WidgetDistributionDefinition;
  /**
  * embedded_app_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#embedded_app_definition DashboardV2#embedded_app_definition}
  */
  readonly embeddedAppDefinition?: DashboardV2WidgetEmbeddedAppDefinition;
  /**
  * event_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#event_stream_definition DashboardV2#event_stream_definition}
  */
  readonly eventStreamDefinition?: DashboardV2WidgetEventStreamDefinition;
  /**
  * event_timeline_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#event_timeline_definition DashboardV2#event_timeline_definition}
  */
  readonly eventTimelineDefinition?: DashboardV2WidgetEventTimelineDefinition;
  /**
  * free_text_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#free_text_definition DashboardV2#free_text_definition}
  */
  readonly freeTextDefinition?: DashboardV2WidgetFreeTextDefinition;
  /**
  * funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#funnel_definition DashboardV2#funnel_definition}
  */
  readonly funnelDefinition?: DashboardV2WidgetFunnelDefinition;
  /**
  * geomap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#geomap_definition DashboardV2#geomap_definition}
  */
  readonly geomapDefinition?: DashboardV2WidgetGeomapDefinition;
  /**
  * group_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_definition DashboardV2#group_definition}
  */
  readonly groupDefinition?: DashboardV2WidgetGroupDefinition;
  /**
  * heatmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#heatmap_definition DashboardV2#heatmap_definition}
  */
  readonly heatmapDefinition?: DashboardV2WidgetHeatmapDefinition;
  /**
  * hostmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hostmap_definition DashboardV2#hostmap_definition}
  */
  readonly hostmapDefinition?: DashboardV2WidgetHostmapDefinition;
  /**
  * iframe_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#iframe_definition DashboardV2#iframe_definition}
  */
  readonly iframeDefinition?: DashboardV2WidgetIframeDefinition;
  /**
  * image_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#image_definition DashboardV2#image_definition}
  */
  readonly imageDefinition?: DashboardV2WidgetImageDefinition;
  /**
  * list_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#list_stream_definition DashboardV2#list_stream_definition}
  */
  readonly listStreamDefinition?: DashboardV2WidgetListStreamDefinition;
  /**
  * log_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#log_stream_definition DashboardV2#log_stream_definition}
  */
  readonly logStreamDefinition?: DashboardV2WidgetLogStreamDefinition;
  /**
  * manage_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#manage_status_definition DashboardV2#manage_status_definition}
  */
  readonly manageStatusDefinition?: DashboardV2WidgetManageStatusDefinition;
  /**
  * note_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#note_definition DashboardV2#note_definition}
  */
  readonly noteDefinition?: DashboardV2WidgetNoteDefinition;
  /**
  * point_plot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#point_plot_definition DashboardV2#point_plot_definition}
  */
  readonly pointPlotDefinition?: DashboardV2WidgetPointPlotDefinition;
  /**
  * powerpack_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#powerpack_definition DashboardV2#powerpack_definition}
  */
  readonly powerpackDefinition?: DashboardV2WidgetPowerpackDefinition;
  /**
  * product_analytics_funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#product_analytics_funnel_definition DashboardV2#product_analytics_funnel_definition}
  */
  readonly productAnalyticsFunnelDefinition?: DashboardV2WidgetProductAnalyticsFunnelDefinition;
  /**
  * query_table_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query_table_definition DashboardV2#query_table_definition}
  */
  readonly queryTableDefinition?: DashboardV2WidgetQueryTableDefinition;
  /**
  * query_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query_value_definition DashboardV2#query_value_definition}
  */
  readonly queryValueDefinition?: DashboardV2WidgetQueryValueDefinition;
  /**
  * retention_curve_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#retention_curve_definition DashboardV2#retention_curve_definition}
  */
  readonly retentionCurveDefinition?: DashboardV2WidgetRetentionCurveDefinition;
  /**
  * run_workflow_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#run_workflow_definition DashboardV2#run_workflow_definition}
  */
  readonly runWorkflowDefinition?: DashboardV2WidgetRunWorkflowDefinition;
  /**
  * sankey_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sankey_definition DashboardV2#sankey_definition}
  */
  readonly sankeyDefinition?: DashboardV2WidgetSankeyDefinition;
  /**
  * scatterplot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#scatterplot_definition DashboardV2#scatterplot_definition}
  */
  readonly scatterplotDefinition?: DashboardV2WidgetScatterplotDefinition;
  /**
  * service_level_objective_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service_level_objective_definition DashboardV2#service_level_objective_definition}
  */
  readonly serviceLevelObjectiveDefinition?: DashboardV2WidgetServiceLevelObjectiveDefinition;
  /**
  * servicemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#servicemap_definition DashboardV2#servicemap_definition}
  */
  readonly servicemapDefinition?: DashboardV2WidgetServicemapDefinition;
  /**
  * slo_list_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_list_definition DashboardV2#slo_list_definition}
  */
  readonly sloListDefinition?: DashboardV2WidgetSloListDefinition;
  /**
  * split_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#split_graph_definition DashboardV2#split_graph_definition}
  */
  readonly splitGraphDefinition?: DashboardV2WidgetSplitGraphDefinition;
  /**
  * sunburst_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sunburst_definition DashboardV2#sunburst_definition}
  */
  readonly sunburstDefinition?: DashboardV2WidgetSunburstDefinition;
  /**
  * timeseries_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timeseries_definition DashboardV2#timeseries_definition}
  */
  readonly timeseriesDefinition?: DashboardV2WidgetTimeseriesDefinition;
  /**
  * toplist_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#toplist_definition DashboardV2#toplist_definition}
  */
  readonly toplistDefinition?: DashboardV2WidgetToplistDefinition;
  /**
  * topology_map_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#topology_map_definition DashboardV2#topology_map_definition}
  */
  readonly topologyMapDefinition?: DashboardV2WidgetTopologyMapDefinition;
  /**
  * trace_service_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#trace_service_definition DashboardV2#trace_service_definition}
  */
  readonly traceServiceDefinition?: DashboardV2WidgetTraceServiceDefinition;
  /**
  * treemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#treemap_definition DashboardV2#treemap_definition}
  */
  readonly treemapDefinition?: DashboardV2WidgetTreemapDefinition;
  /**
  * widget_layout block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#widget_layout DashboardV2#widget_layout}
  */
  readonly widgetLayout?: DashboardV2WidgetWidgetLayout;
  /**
  * wildcard_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#wildcard_definition DashboardV2#wildcard_definition}
  */
  readonly wildcardDefinition?: DashboardV2WidgetWildcardDefinition;
}

export function dashboardV2WidgetToTerraform(struct?: DashboardV2Widget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.numberToTerraform(struct!.id),
    alert_graph_definition: dashboardV2WidgetAlertGraphDefinitionToTerraform(struct!.alertGraphDefinition),
    alert_value_definition: dashboardV2WidgetAlertValueDefinitionToTerraform(struct!.alertValueDefinition),
    bar_chart_definition: dashboardV2WidgetBarChartDefinitionToTerraform(struct!.barChartDefinition),
    change_definition: dashboardV2WidgetChangeDefinitionToTerraform(struct!.changeDefinition),
    check_status_definition: dashboardV2WidgetCheckStatusDefinitionToTerraform(struct!.checkStatusDefinition),
    cohort_definition: dashboardV2WidgetCohortDefinitionToTerraform(struct!.cohortDefinition),
    distribution_definition: dashboardV2WidgetDistributionDefinitionToTerraform(struct!.distributionDefinition),
    embedded_app_definition: dashboardV2WidgetEmbeddedAppDefinitionToTerraform(struct!.embeddedAppDefinition),
    event_stream_definition: dashboardV2WidgetEventStreamDefinitionToTerraform(struct!.eventStreamDefinition),
    event_timeline_definition: dashboardV2WidgetEventTimelineDefinitionToTerraform(struct!.eventTimelineDefinition),
    free_text_definition: dashboardV2WidgetFreeTextDefinitionToTerraform(struct!.freeTextDefinition),
    funnel_definition: dashboardV2WidgetFunnelDefinitionToTerraform(struct!.funnelDefinition),
    geomap_definition: dashboardV2WidgetGeomapDefinitionToTerraform(struct!.geomapDefinition),
    group_definition: dashboardV2WidgetGroupDefinitionToTerraform(struct!.groupDefinition),
    heatmap_definition: dashboardV2WidgetHeatmapDefinitionToTerraform(struct!.heatmapDefinition),
    hostmap_definition: dashboardV2WidgetHostmapDefinitionToTerraform(struct!.hostmapDefinition),
    iframe_definition: dashboardV2WidgetIframeDefinitionToTerraform(struct!.iframeDefinition),
    image_definition: dashboardV2WidgetImageDefinitionToTerraform(struct!.imageDefinition),
    list_stream_definition: dashboardV2WidgetListStreamDefinitionToTerraform(struct!.listStreamDefinition),
    log_stream_definition: dashboardV2WidgetLogStreamDefinitionToTerraform(struct!.logStreamDefinition),
    manage_status_definition: dashboardV2WidgetManageStatusDefinitionToTerraform(struct!.manageStatusDefinition),
    note_definition: dashboardV2WidgetNoteDefinitionToTerraform(struct!.noteDefinition),
    point_plot_definition: dashboardV2WidgetPointPlotDefinitionToTerraform(struct!.pointPlotDefinition),
    powerpack_definition: dashboardV2WidgetPowerpackDefinitionToTerraform(struct!.powerpackDefinition),
    product_analytics_funnel_definition: dashboardV2WidgetProductAnalyticsFunnelDefinitionToTerraform(struct!.productAnalyticsFunnelDefinition),
    query_table_definition: dashboardV2WidgetQueryTableDefinitionToTerraform(struct!.queryTableDefinition),
    query_value_definition: dashboardV2WidgetQueryValueDefinitionToTerraform(struct!.queryValueDefinition),
    retention_curve_definition: dashboardV2WidgetRetentionCurveDefinitionToTerraform(struct!.retentionCurveDefinition),
    run_workflow_definition: dashboardV2WidgetRunWorkflowDefinitionToTerraform(struct!.runWorkflowDefinition),
    sankey_definition: dashboardV2WidgetSankeyDefinitionToTerraform(struct!.sankeyDefinition),
    scatterplot_definition: dashboardV2WidgetScatterplotDefinitionToTerraform(struct!.scatterplotDefinition),
    service_level_objective_definition: dashboardV2WidgetServiceLevelObjectiveDefinitionToTerraform(struct!.serviceLevelObjectiveDefinition),
    servicemap_definition: dashboardV2WidgetServicemapDefinitionToTerraform(struct!.servicemapDefinition),
    slo_list_definition: dashboardV2WidgetSloListDefinitionToTerraform(struct!.sloListDefinition),
    split_graph_definition: dashboardV2WidgetSplitGraphDefinitionToTerraform(struct!.splitGraphDefinition),
    sunburst_definition: dashboardV2WidgetSunburstDefinitionToTerraform(struct!.sunburstDefinition),
    timeseries_definition: dashboardV2WidgetTimeseriesDefinitionToTerraform(struct!.timeseriesDefinition),
    toplist_definition: dashboardV2WidgetToplistDefinitionToTerraform(struct!.toplistDefinition),
    topology_map_definition: dashboardV2WidgetTopologyMapDefinitionToTerraform(struct!.topologyMapDefinition),
    trace_service_definition: dashboardV2WidgetTraceServiceDefinitionToTerraform(struct!.traceServiceDefinition),
    treemap_definition: dashboardV2WidgetTreemapDefinitionToTerraform(struct!.treemapDefinition),
    widget_layout: dashboardV2WidgetWidgetLayoutToTerraform(struct!.widgetLayout),
    wildcard_definition: dashboardV2WidgetWildcardDefinitionToTerraform(struct!.wildcardDefinition),
  }
}


export function dashboardV2WidgetToHclTerraform(struct?: DashboardV2Widget | cdktn.IResolvable): any {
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
      value: dashboardV2WidgetAlertGraphDefinitionToHclTerraform(struct!.alertGraphDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetAlertGraphDefinitionList",
    },
    alert_value_definition: {
      value: dashboardV2WidgetAlertValueDefinitionToHclTerraform(struct!.alertValueDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetAlertValueDefinitionList",
    },
    bar_chart_definition: {
      value: dashboardV2WidgetBarChartDefinitionToHclTerraform(struct!.barChartDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetBarChartDefinitionList",
    },
    change_definition: {
      value: dashboardV2WidgetChangeDefinitionToHclTerraform(struct!.changeDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionList",
    },
    check_status_definition: {
      value: dashboardV2WidgetCheckStatusDefinitionToHclTerraform(struct!.checkStatusDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetCheckStatusDefinitionList",
    },
    cohort_definition: {
      value: dashboardV2WidgetCohortDefinitionToHclTerraform(struct!.cohortDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetCohortDefinitionList",
    },
    distribution_definition: {
      value: dashboardV2WidgetDistributionDefinitionToHclTerraform(struct!.distributionDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetDistributionDefinitionList",
    },
    embedded_app_definition: {
      value: dashboardV2WidgetEmbeddedAppDefinitionToHclTerraform(struct!.embeddedAppDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetEmbeddedAppDefinitionList",
    },
    event_stream_definition: {
      value: dashboardV2WidgetEventStreamDefinitionToHclTerraform(struct!.eventStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetEventStreamDefinitionList",
    },
    event_timeline_definition: {
      value: dashboardV2WidgetEventTimelineDefinitionToHclTerraform(struct!.eventTimelineDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetEventTimelineDefinitionList",
    },
    free_text_definition: {
      value: dashboardV2WidgetFreeTextDefinitionToHclTerraform(struct!.freeTextDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetFreeTextDefinitionList",
    },
    funnel_definition: {
      value: dashboardV2WidgetFunnelDefinitionToHclTerraform(struct!.funnelDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetFunnelDefinitionList",
    },
    geomap_definition: {
      value: dashboardV2WidgetGeomapDefinitionToHclTerraform(struct!.geomapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetGeomapDefinitionList",
    },
    group_definition: {
      value: dashboardV2WidgetGroupDefinitionToHclTerraform(struct!.groupDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetGroupDefinitionList",
    },
    heatmap_definition: {
      value: dashboardV2WidgetHeatmapDefinitionToHclTerraform(struct!.heatmapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionList",
    },
    hostmap_definition: {
      value: dashboardV2WidgetHostmapDefinitionToHclTerraform(struct!.hostmapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionList",
    },
    iframe_definition: {
      value: dashboardV2WidgetIframeDefinitionToHclTerraform(struct!.iframeDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetIframeDefinitionList",
    },
    image_definition: {
      value: dashboardV2WidgetImageDefinitionToHclTerraform(struct!.imageDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetImageDefinitionList",
    },
    list_stream_definition: {
      value: dashboardV2WidgetListStreamDefinitionToHclTerraform(struct!.listStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetListStreamDefinitionList",
    },
    log_stream_definition: {
      value: dashboardV2WidgetLogStreamDefinitionToHclTerraform(struct!.logStreamDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetLogStreamDefinitionList",
    },
    manage_status_definition: {
      value: dashboardV2WidgetManageStatusDefinitionToHclTerraform(struct!.manageStatusDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetManageStatusDefinitionList",
    },
    note_definition: {
      value: dashboardV2WidgetNoteDefinitionToHclTerraform(struct!.noteDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetNoteDefinitionList",
    },
    point_plot_definition: {
      value: dashboardV2WidgetPointPlotDefinitionToHclTerraform(struct!.pointPlotDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetPointPlotDefinitionList",
    },
    powerpack_definition: {
      value: dashboardV2WidgetPowerpackDefinitionToHclTerraform(struct!.powerpackDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetPowerpackDefinitionList",
    },
    product_analytics_funnel_definition: {
      value: dashboardV2WidgetProductAnalyticsFunnelDefinitionToHclTerraform(struct!.productAnalyticsFunnelDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetProductAnalyticsFunnelDefinitionList",
    },
    query_table_definition: {
      value: dashboardV2WidgetQueryTableDefinitionToHclTerraform(struct!.queryTableDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetQueryTableDefinitionList",
    },
    query_value_definition: {
      value: dashboardV2WidgetQueryValueDefinitionToHclTerraform(struct!.queryValueDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetQueryValueDefinitionList",
    },
    retention_curve_definition: {
      value: dashboardV2WidgetRetentionCurveDefinitionToHclTerraform(struct!.retentionCurveDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetRetentionCurveDefinitionList",
    },
    run_workflow_definition: {
      value: dashboardV2WidgetRunWorkflowDefinitionToHclTerraform(struct!.runWorkflowDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetRunWorkflowDefinitionList",
    },
    sankey_definition: {
      value: dashboardV2WidgetSankeyDefinitionToHclTerraform(struct!.sankeyDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSankeyDefinitionList",
    },
    scatterplot_definition: {
      value: dashboardV2WidgetScatterplotDefinitionToHclTerraform(struct!.scatterplotDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetScatterplotDefinitionList",
    },
    service_level_objective_definition: {
      value: dashboardV2WidgetServiceLevelObjectiveDefinitionToHclTerraform(struct!.serviceLevelObjectiveDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetServiceLevelObjectiveDefinitionList",
    },
    servicemap_definition: {
      value: dashboardV2WidgetServicemapDefinitionToHclTerraform(struct!.servicemapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetServicemapDefinitionList",
    },
    slo_list_definition: {
      value: dashboardV2WidgetSloListDefinitionToHclTerraform(struct!.sloListDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSloListDefinitionList",
    },
    split_graph_definition: {
      value: dashboardV2WidgetSplitGraphDefinitionToHclTerraform(struct!.splitGraphDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSplitGraphDefinitionList",
    },
    sunburst_definition: {
      value: dashboardV2WidgetSunburstDefinitionToHclTerraform(struct!.sunburstDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSunburstDefinitionList",
    },
    timeseries_definition: {
      value: dashboardV2WidgetTimeseriesDefinitionToHclTerraform(struct!.timeseriesDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetTimeseriesDefinitionList",
    },
    toplist_definition: {
      value: dashboardV2WidgetToplistDefinitionToHclTerraform(struct!.toplistDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetToplistDefinitionList",
    },
    topology_map_definition: {
      value: dashboardV2WidgetTopologyMapDefinitionToHclTerraform(struct!.topologyMapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetTopologyMapDefinitionList",
    },
    trace_service_definition: {
      value: dashboardV2WidgetTraceServiceDefinitionToHclTerraform(struct!.traceServiceDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetTraceServiceDefinitionList",
    },
    treemap_definition: {
      value: dashboardV2WidgetTreemapDefinitionToHclTerraform(struct!.treemapDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetTreemapDefinitionList",
    },
    widget_layout: {
      value: dashboardV2WidgetWidgetLayoutToHclTerraform(struct!.widgetLayout),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWidgetLayoutList",
    },
    wildcard_definition: {
      value: dashboardV2WidgetWildcardDefinitionToHclTerraform(struct!.wildcardDefinition),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2Widget | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardV2Widget | cdktn.IResolvable | undefined) {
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
  private _alertGraphDefinition = new DashboardV2WidgetAlertGraphDefinitionOutputReference(this, "alert_graph_definition");
  public get alertGraphDefinition() {
    return this._alertGraphDefinition;
  }
  public putAlertGraphDefinition(value: DashboardV2WidgetAlertGraphDefinition) {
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
  private _alertValueDefinition = new DashboardV2WidgetAlertValueDefinitionOutputReference(this, "alert_value_definition");
  public get alertValueDefinition() {
    return this._alertValueDefinition;
  }
  public putAlertValueDefinition(value: DashboardV2WidgetAlertValueDefinition) {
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
  private _barChartDefinition = new DashboardV2WidgetBarChartDefinitionOutputReference(this, "bar_chart_definition");
  public get barChartDefinition() {
    return this._barChartDefinition;
  }
  public putBarChartDefinition(value: DashboardV2WidgetBarChartDefinition) {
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
  private _changeDefinition = new DashboardV2WidgetChangeDefinitionOutputReference(this, "change_definition");
  public get changeDefinition() {
    return this._changeDefinition;
  }
  public putChangeDefinition(value: DashboardV2WidgetChangeDefinition) {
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
  private _checkStatusDefinition = new DashboardV2WidgetCheckStatusDefinitionOutputReference(this, "check_status_definition");
  public get checkStatusDefinition() {
    return this._checkStatusDefinition;
  }
  public putCheckStatusDefinition(value: DashboardV2WidgetCheckStatusDefinition) {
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
  private _cohortDefinition = new DashboardV2WidgetCohortDefinitionOutputReference(this, "cohort_definition");
  public get cohortDefinition() {
    return this._cohortDefinition;
  }
  public putCohortDefinition(value: DashboardV2WidgetCohortDefinition) {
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
  private _distributionDefinition = new DashboardV2WidgetDistributionDefinitionOutputReference(this, "distribution_definition");
  public get distributionDefinition() {
    return this._distributionDefinition;
  }
  public putDistributionDefinition(value: DashboardV2WidgetDistributionDefinition) {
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
  private _embeddedAppDefinition = new DashboardV2WidgetEmbeddedAppDefinitionOutputReference(this, "embedded_app_definition");
  public get embeddedAppDefinition() {
    return this._embeddedAppDefinition;
  }
  public putEmbeddedAppDefinition(value: DashboardV2WidgetEmbeddedAppDefinition) {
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
  private _eventStreamDefinition = new DashboardV2WidgetEventStreamDefinitionOutputReference(this, "event_stream_definition");
  public get eventStreamDefinition() {
    return this._eventStreamDefinition;
  }
  public putEventStreamDefinition(value: DashboardV2WidgetEventStreamDefinition) {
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
  private _eventTimelineDefinition = new DashboardV2WidgetEventTimelineDefinitionOutputReference(this, "event_timeline_definition");
  public get eventTimelineDefinition() {
    return this._eventTimelineDefinition;
  }
  public putEventTimelineDefinition(value: DashboardV2WidgetEventTimelineDefinition) {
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
  private _freeTextDefinition = new DashboardV2WidgetFreeTextDefinitionOutputReference(this, "free_text_definition");
  public get freeTextDefinition() {
    return this._freeTextDefinition;
  }
  public putFreeTextDefinition(value: DashboardV2WidgetFreeTextDefinition) {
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
  private _funnelDefinition = new DashboardV2WidgetFunnelDefinitionOutputReference(this, "funnel_definition");
  public get funnelDefinition() {
    return this._funnelDefinition;
  }
  public putFunnelDefinition(value: DashboardV2WidgetFunnelDefinition) {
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
  private _geomapDefinition = new DashboardV2WidgetGeomapDefinitionOutputReference(this, "geomap_definition");
  public get geomapDefinition() {
    return this._geomapDefinition;
  }
  public putGeomapDefinition(value: DashboardV2WidgetGeomapDefinition) {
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
  private _groupDefinition = new DashboardV2WidgetGroupDefinitionOutputReference(this, "group_definition");
  public get groupDefinition() {
    return this._groupDefinition;
  }
  public putGroupDefinition(value: DashboardV2WidgetGroupDefinition) {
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
  private _heatmapDefinition = new DashboardV2WidgetHeatmapDefinitionOutputReference(this, "heatmap_definition");
  public get heatmapDefinition() {
    return this._heatmapDefinition;
  }
  public putHeatmapDefinition(value: DashboardV2WidgetHeatmapDefinition) {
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
  private _hostmapDefinition = new DashboardV2WidgetHostmapDefinitionOutputReference(this, "hostmap_definition");
  public get hostmapDefinition() {
    return this._hostmapDefinition;
  }
  public putHostmapDefinition(value: DashboardV2WidgetHostmapDefinition) {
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
  private _iframeDefinition = new DashboardV2WidgetIframeDefinitionOutputReference(this, "iframe_definition");
  public get iframeDefinition() {
    return this._iframeDefinition;
  }
  public putIframeDefinition(value: DashboardV2WidgetIframeDefinition) {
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
  private _imageDefinition = new DashboardV2WidgetImageDefinitionOutputReference(this, "image_definition");
  public get imageDefinition() {
    return this._imageDefinition;
  }
  public putImageDefinition(value: DashboardV2WidgetImageDefinition) {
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
  private _listStreamDefinition = new DashboardV2WidgetListStreamDefinitionOutputReference(this, "list_stream_definition");
  public get listStreamDefinition() {
    return this._listStreamDefinition;
  }
  public putListStreamDefinition(value: DashboardV2WidgetListStreamDefinition) {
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
  private _logStreamDefinition = new DashboardV2WidgetLogStreamDefinitionOutputReference(this, "log_stream_definition");
  public get logStreamDefinition() {
    return this._logStreamDefinition;
  }
  public putLogStreamDefinition(value: DashboardV2WidgetLogStreamDefinition) {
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
  private _manageStatusDefinition = new DashboardV2WidgetManageStatusDefinitionOutputReference(this, "manage_status_definition");
  public get manageStatusDefinition() {
    return this._manageStatusDefinition;
  }
  public putManageStatusDefinition(value: DashboardV2WidgetManageStatusDefinition) {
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
  private _noteDefinition = new DashboardV2WidgetNoteDefinitionOutputReference(this, "note_definition");
  public get noteDefinition() {
    return this._noteDefinition;
  }
  public putNoteDefinition(value: DashboardV2WidgetNoteDefinition) {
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
  private _pointPlotDefinition = new DashboardV2WidgetPointPlotDefinitionOutputReference(this, "point_plot_definition");
  public get pointPlotDefinition() {
    return this._pointPlotDefinition;
  }
  public putPointPlotDefinition(value: DashboardV2WidgetPointPlotDefinition) {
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
  private _powerpackDefinition = new DashboardV2WidgetPowerpackDefinitionOutputReference(this, "powerpack_definition");
  public get powerpackDefinition() {
    return this._powerpackDefinition;
  }
  public putPowerpackDefinition(value: DashboardV2WidgetPowerpackDefinition) {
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
  private _productAnalyticsFunnelDefinition = new DashboardV2WidgetProductAnalyticsFunnelDefinitionOutputReference(this, "product_analytics_funnel_definition");
  public get productAnalyticsFunnelDefinition() {
    return this._productAnalyticsFunnelDefinition;
  }
  public putProductAnalyticsFunnelDefinition(value: DashboardV2WidgetProductAnalyticsFunnelDefinition) {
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
  private _queryTableDefinition = new DashboardV2WidgetQueryTableDefinitionOutputReference(this, "query_table_definition");
  public get queryTableDefinition() {
    return this._queryTableDefinition;
  }
  public putQueryTableDefinition(value: DashboardV2WidgetQueryTableDefinition) {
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
  private _queryValueDefinition = new DashboardV2WidgetQueryValueDefinitionOutputReference(this, "query_value_definition");
  public get queryValueDefinition() {
    return this._queryValueDefinition;
  }
  public putQueryValueDefinition(value: DashboardV2WidgetQueryValueDefinition) {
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
  private _retentionCurveDefinition = new DashboardV2WidgetRetentionCurveDefinitionOutputReference(this, "retention_curve_definition");
  public get retentionCurveDefinition() {
    return this._retentionCurveDefinition;
  }
  public putRetentionCurveDefinition(value: DashboardV2WidgetRetentionCurveDefinition) {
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
  private _runWorkflowDefinition = new DashboardV2WidgetRunWorkflowDefinitionOutputReference(this, "run_workflow_definition");
  public get runWorkflowDefinition() {
    return this._runWorkflowDefinition;
  }
  public putRunWorkflowDefinition(value: DashboardV2WidgetRunWorkflowDefinition) {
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
  private _sankeyDefinition = new DashboardV2WidgetSankeyDefinitionOutputReference(this, "sankey_definition");
  public get sankeyDefinition() {
    return this._sankeyDefinition;
  }
  public putSankeyDefinition(value: DashboardV2WidgetSankeyDefinition) {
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
  private _scatterplotDefinition = new DashboardV2WidgetScatterplotDefinitionOutputReference(this, "scatterplot_definition");
  public get scatterplotDefinition() {
    return this._scatterplotDefinition;
  }
  public putScatterplotDefinition(value: DashboardV2WidgetScatterplotDefinition) {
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
  private _serviceLevelObjectiveDefinition = new DashboardV2WidgetServiceLevelObjectiveDefinitionOutputReference(this, "service_level_objective_definition");
  public get serviceLevelObjectiveDefinition() {
    return this._serviceLevelObjectiveDefinition;
  }
  public putServiceLevelObjectiveDefinition(value: DashboardV2WidgetServiceLevelObjectiveDefinition) {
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
  private _servicemapDefinition = new DashboardV2WidgetServicemapDefinitionOutputReference(this, "servicemap_definition");
  public get servicemapDefinition() {
    return this._servicemapDefinition;
  }
  public putServicemapDefinition(value: DashboardV2WidgetServicemapDefinition) {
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
  private _sloListDefinition = new DashboardV2WidgetSloListDefinitionOutputReference(this, "slo_list_definition");
  public get sloListDefinition() {
    return this._sloListDefinition;
  }
  public putSloListDefinition(value: DashboardV2WidgetSloListDefinition) {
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
  private _splitGraphDefinition = new DashboardV2WidgetSplitGraphDefinitionOutputReference(this, "split_graph_definition");
  public get splitGraphDefinition() {
    return this._splitGraphDefinition;
  }
  public putSplitGraphDefinition(value: DashboardV2WidgetSplitGraphDefinition) {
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
  private _sunburstDefinition = new DashboardV2WidgetSunburstDefinitionOutputReference(this, "sunburst_definition");
  public get sunburstDefinition() {
    return this._sunburstDefinition;
  }
  public putSunburstDefinition(value: DashboardV2WidgetSunburstDefinition) {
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
  private _timeseriesDefinition = new DashboardV2WidgetTimeseriesDefinitionOutputReference(this, "timeseries_definition");
  public get timeseriesDefinition() {
    return this._timeseriesDefinition;
  }
  public putTimeseriesDefinition(value: DashboardV2WidgetTimeseriesDefinition) {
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
  private _toplistDefinition = new DashboardV2WidgetToplistDefinitionOutputReference(this, "toplist_definition");
  public get toplistDefinition() {
    return this._toplistDefinition;
  }
  public putToplistDefinition(value: DashboardV2WidgetToplistDefinition) {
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
  private _topologyMapDefinition = new DashboardV2WidgetTopologyMapDefinitionOutputReference(this, "topology_map_definition");
  public get topologyMapDefinition() {
    return this._topologyMapDefinition;
  }
  public putTopologyMapDefinition(value: DashboardV2WidgetTopologyMapDefinition) {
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
  private _traceServiceDefinition = new DashboardV2WidgetTraceServiceDefinitionOutputReference(this, "trace_service_definition");
  public get traceServiceDefinition() {
    return this._traceServiceDefinition;
  }
  public putTraceServiceDefinition(value: DashboardV2WidgetTraceServiceDefinition) {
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
  private _treemapDefinition = new DashboardV2WidgetTreemapDefinitionOutputReference(this, "treemap_definition");
  public get treemapDefinition() {
    return this._treemapDefinition;
  }
  public putTreemapDefinition(value: DashboardV2WidgetTreemapDefinition) {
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
  private _widgetLayout = new DashboardV2WidgetWidgetLayoutOutputReference(this, "widget_layout");
  public get widgetLayout() {
    return this._widgetLayout;
  }
  public putWidgetLayout(value: DashboardV2WidgetWidgetLayout) {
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
  private _wildcardDefinition = new DashboardV2WidgetWildcardDefinitionOutputReference(this, "wildcard_definition");
  public get wildcardDefinition() {
    return this._wildcardDefinition;
  }
  public putWildcardDefinition(value: DashboardV2WidgetWildcardDefinition) {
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

export class DashboardV2WidgetList extends cdktn.ComplexList {
  public internalValue? : DashboardV2Widget[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetOutputReference {
    return new DashboardV2WidgetOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
