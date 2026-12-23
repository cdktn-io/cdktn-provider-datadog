/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaList,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
dashboardV2DefaultTimeframeFixedToTerraform,
dashboardV2DefaultTimeframeFixedToHclTerraform,
DashboardV2DefaultTimeframeFixedOutputReference,
dashboardV2DefaultTimeframeLiveToTerraform,
dashboardV2DefaultTimeframeLiveToHclTerraform,
DashboardV2DefaultTimeframeLiveOutputReference,
dashboardV2DefaultTimeframeToTerraform,
dashboardV2DefaultTimeframeToHclTerraform,
DashboardV2DefaultTimeframeOutputReference,
dashboardV2WidgetChangeDefinitionCustomLinkToTerraform,
dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform,
DashboardV2WidgetChangeDefinitionCustomLinkList,
DashboardV2WidgetAlertGraphDefinition,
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
import { DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryComputeQuery,
DashboardV2WidgetWildcardDefinitionRequestTreemapRequestApmQuery,
DashboardV2WidgetWildcardDefinitionRequestTreemapRequestFormula,
DashboardV2WidgetWildcardDefinitionRequestTreemapRequestLogQuery,
DashboardV2WidgetWildcardDefinitionRequestTreemapRequestProcessQuery,
DashboardV2WidgetWildcardDefinitionRequestTreemapRequestQuery,
DashboardV2WidgetWildcardDefinitionRequestHistogramRequest,
dashboardV2WidgetWildcardDefinitionRequestHistogramRequestToTerraform,
dashboardV2WidgetWildcardDefinitionRequestHistogramRequestToHclTerraform,
DashboardV2WidgetWildcardDefinitionRequestHistogramRequestOutputReference,
DashboardV2WidgetWildcardDefinitionRequestListstreamRequest,
dashboardV2WidgetWildcardDefinitionRequestListstreamRequestToTerraform,
dashboardV2WidgetWildcardDefinitionRequestListstreamRequestToHclTerraform,
DashboardV2WidgetWildcardDefinitionRequestListstreamRequestOutputReference,
DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequest,
dashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestToTerraform,
dashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestToHclTerraform,
DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestOutputReference,
DashboardV2WidgetWildcardDefinitionCustomLink } from './structs10800';
import { dashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortToTerraform,
dashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortToHclTerraform,
DashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortOutputReference,
dashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortToTerraform,
dashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortToHclTerraform,
DashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortOutputReference,
dashboardV2WidgetToplistDefinitionRequestSortOrderByToTerraform,
dashboardV2WidgetToplistDefinitionRequestSortOrderByToHclTerraform,
dashboardV2WidgetToplistDefinitionRequestSortToTerraform,
dashboardV2WidgetToplistDefinitionRequestSortToHclTerraform,
DashboardV2WidgetToplistDefinitionRequestSortOutputReference,
DashboardV2WidgetToplistDefinition,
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
DashboardV2WidgetTraceServiceDefinitionOutputReference,
DashboardV2WidgetTreemapDefinition,
dashboardV2WidgetTreemapDefinitionToTerraform,
dashboardV2WidgetTreemapDefinitionToHclTerraform,
DashboardV2WidgetTreemapDefinitionOutputReference,
DashboardV2WidgetWidgetLayout,
dashboardV2WidgetWidgetLayoutToTerraform,
dashboardV2WidgetWidgetLayoutToHclTerraform,
DashboardV2WidgetWidgetLayoutOutputReference } from './structs10400';
import { dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform,
dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform,
DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference,
DashboardV2WidgetHeatmapDefinition,
dashboardV2WidgetHeatmapDefinitionToTerraform,
dashboardV2WidgetHeatmapDefinitionToHclTerraform,
DashboardV2WidgetHeatmapDefinitionOutputReference } from './structs5600';
import { dashboardV2WidgetChangeDefinitionRequestQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryList,
DashboardV2WidgetChangeDefinition,
dashboardV2WidgetChangeDefinitionToTerraform,
dashboardV2WidgetChangeDefinitionToHclTerraform,
DashboardV2WidgetChangeDefinitionOutputReference,
DashboardV2WidgetCheckStatusDefinition,
dashboardV2WidgetCheckStatusDefinitionToTerraform,
dashboardV2WidgetCheckStatusDefinitionToHclTerraform,
DashboardV2WidgetCheckStatusDefinitionOutputReference,
DashboardV2WidgetCohortDefinition,
dashboardV2WidgetCohortDefinitionToTerraform,
dashboardV2WidgetCohortDefinitionToHclTerraform,
DashboardV2WidgetCohortDefinitionOutputReference } from './structs400';
import { DashboardV2WidgetDistributionDefinition,
dashboardV2WidgetDistributionDefinitionToTerraform,
dashboardV2WidgetDistributionDefinitionToHclTerraform,
DashboardV2WidgetDistributionDefinitionOutputReference,
DashboardV2WidgetEmbeddedAppDefinition,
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
DashboardV2WidgetGeomapDefinitionOutputReference } from './structs800';
import { DashboardV2WidgetGroupDefinition,
dashboardV2WidgetGroupDefinitionToTerraform,
dashboardV2WidgetGroupDefinitionToHclTerraform,
DashboardV2WidgetGroupDefinitionOutputReference } from './structs5200';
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
DashboardV2WidgetImageDefinitionOutputReference } from './structs6000';
import { DashboardV2WidgetListStreamDefinition,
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
DashboardV2WidgetPowerpackDefinitionOutputReference,
DashboardV2WidgetProductAnalyticsFunnelDefinition,
dashboardV2WidgetProductAnalyticsFunnelDefinitionToTerraform,
dashboardV2WidgetProductAnalyticsFunnelDefinitionToHclTerraform,
DashboardV2WidgetProductAnalyticsFunnelDefinitionOutputReference,
DashboardV2WidgetQueryTableDefinition,
dashboardV2WidgetQueryTableDefinitionToTerraform,
dashboardV2WidgetQueryTableDefinitionToHclTerraform,
DashboardV2WidgetQueryTableDefinitionOutputReference } from './structs6400';
import { DashboardV2WidgetQueryValueDefinition,
dashboardV2WidgetQueryValueDefinitionToTerraform,
dashboardV2WidgetQueryValueDefinitionToHclTerraform,
DashboardV2WidgetQueryValueDefinitionOutputReference,
DashboardV2WidgetRetentionCurveDefinition,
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
DashboardV2WidgetSankeyDefinitionOutputReference } from './structs6800';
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
DashboardV2WidgetSloListDefinitionOutputReference } from './structs7600';
import { DashboardV2WidgetSplitGraphDefinition,
dashboardV2WidgetSplitGraphDefinitionToTerraform,
dashboardV2WidgetSplitGraphDefinitionToHclTerraform,
DashboardV2WidgetSplitGraphDefinitionOutputReference } from './structs9600';
import { DashboardV2WidgetSunburstDefinition,
dashboardV2WidgetSunburstDefinitionToTerraform,
dashboardV2WidgetSunburstDefinitionToHclTerraform,
DashboardV2WidgetSunburstDefinitionOutputReference,
DashboardV2WidgetTimeseriesDefinition,
dashboardV2WidgetTimeseriesDefinitionToTerraform,
dashboardV2WidgetTimeseriesDefinitionToHclTerraform,
DashboardV2WidgetTimeseriesDefinitionOutputReference } from './structs10000';
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupByToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSort {
  /**
  * The index of the formula to sort by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: number;
  /**
  * Widget sorting direction. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSortToTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSortToHclTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByFormulaSortToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSort {
  /**
  * The name of the group tag to sort by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Widget sorting direction. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSortToTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSortToHclTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByGroupSortToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderBy {
  /**
  * formula_sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula_sort DashboardV2#formula_sort}
  */
  readonly formulaSort?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByFormulaSort;
  /**
  * group_sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_sort DashboardV2#group_sort}
  */
  readonly groupSort?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByGroupSort;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderBy | cdktn.IResolvable): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderByToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderBy | cdktn.IResolvable): any {
  return dashboardV2WidgetToplistDefinitionRequestSortOrderByToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort {
  /**
  * The number of items to limit the widget to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * order_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order_by DashboardV2#order_by}
  */
  readonly orderBy?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortOrderBy[] | cdktn.IResolvable;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortToTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestSortToHclTerraform(struct?: DashboardV2WidgetToplistDefinitionRequestSortOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort): any {
  return dashboardV2WidgetToplistDefinitionRequestSortToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle {
  /**
  * How to order series. Valid values are `tags`, `values`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order_by DashboardV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyleToTerraform(struct?: DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle): any {
  return dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyleToHclTerraform(struct?: DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle): any {
  return dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionRequestTreemapRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_query DashboardV2#apm_query}
  */
  readonly apmQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle;
}

export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    apm_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    formula: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    log_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
    sort: dashboardV2WidgetToplistDefinitionRequestSortToTerraform(struct!.sort),
    style: dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function dashboardV2WidgetWildcardDefinitionRequestTreemapRequestToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestOutputReference | DashboardV2WidgetWildcardDefinitionRequestTreemapRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    q: {
      value: cdktn.stringToHclTerraform(struct!.q),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    apm_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestFormulaList",
    },
    log_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    sort: {
      value: dashboardV2WidgetToplistDefinitionRequestSortToHclTerraform(struct!.sort),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetToplistDefinitionRequestSortList",
    },
    style: {
      value: dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetWildcardDefinitionRequestTreemapRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequest | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._q !== undefined) {
      hasAnyValues = true;
      internalValueResult.q = this._q;
    }
    if (this._apmQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmQuery = this._apmQuery?.internalValue;
    }
    if (this._formula?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula?.internalValue;
    }
    if (this._logQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logQuery = this._logQuery?.internalValue;
    }
    if (this._processQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.processQuery = this._processQuery?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    if (this._rumQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rumQuery = this._rumQuery?.internalValue;
    }
    if (this._securityQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.securityQuery = this._securityQuery?.internalValue;
    }
    if (this._sort?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sort = this._sort?.internalValue;
    }
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequest | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._q = undefined;
      this._apmQuery.internalValue = undefined;
      this._formula.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
      this._securityQuery.internalValue = undefined;
      this._sort.internalValue = undefined;
      this._style.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._q = value.q;
      this._apmQuery.internalValue = value.apmQuery;
      this._formula.internalValue = value.formula;
      this._logQuery.internalValue = value.logQuery;
      this._processQuery.internalValue = value.processQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
      this._securityQuery.internalValue = value.securityQuery;
      this._sort.internalValue = value.sort;
      this._style.internalValue = value.style;
    }
  }

  // q - computed: false, optional: true, required: false
  private _q?: string; 
  public get q() {
    return this.getStringAttribute('q');
  }
  public set q(value: string) {
    this._q = value;
  }
  public resetQ() {
    this._q = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qInput() {
    return this._q;
  }

  // apm_query - computed: false, optional: true, required: false
  private _apmQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new DashboardV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }

  // sort - computed: false, optional: true, required: false
  private _sort = new DashboardV2WidgetToplistDefinitionRequestSortOutputReference(this, "sort");
  public get sort() {
    return this._sort;
  }
  public putSort(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort) {
    this._sort.internalValue = value;
  }
  public resetSort() {
    this._sort.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sortInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestSort | undefined {
    return this._sort.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput(): DashboardV2WidgetWildcardDefinitionRequestTreemapRequestStyle | undefined {
    return this._style.internalValue;
  }
}
export interface DashboardV2WidgetWildcardDefinitionRequest {
  /**
  * histogram_request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#histogram_request DashboardV2#histogram_request}
  */
  readonly histogramRequest?: DashboardV2WidgetWildcardDefinitionRequestHistogramRequest;
  /**
  * liststream_request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#liststream_request DashboardV2#liststream_request}
  */
  readonly liststreamRequest?: DashboardV2WidgetWildcardDefinitionRequestListstreamRequest;
  /**
  * timeseries_request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeseries_request DashboardV2#timeseries_request}
  */
  readonly timeseriesRequest?: DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequest;
  /**
  * treemap_request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#treemap_request DashboardV2#treemap_request}
  */
  readonly treemapRequest?: DashboardV2WidgetWildcardDefinitionRequestTreemapRequest;
}

export function dashboardV2WidgetWildcardDefinitionRequestToTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    histogram_request: dashboardV2WidgetWildcardDefinitionRequestHistogramRequestToTerraform(struct!.histogramRequest),
    liststream_request: dashboardV2WidgetWildcardDefinitionRequestListstreamRequestToTerraform(struct!.liststreamRequest),
    timeseries_request: dashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestToTerraform(struct!.timeseriesRequest),
    treemap_request: dashboardV2WidgetWildcardDefinitionRequestTreemapRequestToTerraform(struct!.treemapRequest),
  }
}


export function dashboardV2WidgetWildcardDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    histogram_request: {
      value: dashboardV2WidgetWildcardDefinitionRequestHistogramRequestToHclTerraform(struct!.histogramRequest),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionRequestHistogramRequestList",
    },
    liststream_request: {
      value: dashboardV2WidgetWildcardDefinitionRequestListstreamRequestToHclTerraform(struct!.liststreamRequest),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionRequestListstreamRequestList",
    },
    timeseries_request: {
      value: dashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestToHclTerraform(struct!.timeseriesRequest),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestList",
    },
    treemap_request: {
      value: dashboardV2WidgetWildcardDefinitionRequestTreemapRequestToHclTerraform(struct!.treemapRequest),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetWildcardDefinitionRequestTreemapRequestList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetWildcardDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetWildcardDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._histogramRequest?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.histogramRequest = this._histogramRequest?.internalValue;
    }
    if (this._liststreamRequest?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.liststreamRequest = this._liststreamRequest?.internalValue;
    }
    if (this._timeseriesRequest?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeseriesRequest = this._timeseriesRequest?.internalValue;
    }
    if (this._treemapRequest?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.treemapRequest = this._treemapRequest?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetWildcardDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._histogramRequest.internalValue = undefined;
      this._liststreamRequest.internalValue = undefined;
      this._timeseriesRequest.internalValue = undefined;
      this._treemapRequest.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._histogramRequest.internalValue = value.histogramRequest;
      this._liststreamRequest.internalValue = value.liststreamRequest;
      this._timeseriesRequest.internalValue = value.timeseriesRequest;
      this._treemapRequest.internalValue = value.treemapRequest;
    }
  }

  // histogram_request - computed: false, optional: true, required: false
  private _histogramRequest = new DashboardV2WidgetWildcardDefinitionRequestHistogramRequestOutputReference(this, "histogram_request");
  public get histogramRequest() {
    return this._histogramRequest;
  }
  public putHistogramRequest(value: DashboardV2WidgetWildcardDefinitionRequestHistogramRequest) {
    this._histogramRequest.internalValue = value;
  }
  public resetHistogramRequest() {
    this._histogramRequest.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get histogramRequestInput() {
    return this._histogramRequest.internalValue;
  }

  // liststream_request - computed: false, optional: true, required: false
  private _liststreamRequest = new DashboardV2WidgetWildcardDefinitionRequestListstreamRequestOutputReference(this, "liststream_request");
  public get liststreamRequest() {
    return this._liststreamRequest;
  }
  public putListstreamRequest(value: DashboardV2WidgetWildcardDefinitionRequestListstreamRequest) {
    this._liststreamRequest.internalValue = value;
  }
  public resetListstreamRequest() {
    this._liststreamRequest.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liststreamRequestInput() {
    return this._liststreamRequest.internalValue;
  }

  // timeseries_request - computed: false, optional: true, required: false
  private _timeseriesRequest = new DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequestOutputReference(this, "timeseries_request");
  public get timeseriesRequest() {
    return this._timeseriesRequest;
  }
  public putTimeseriesRequest(value: DashboardV2WidgetWildcardDefinitionRequestTimeseriesRequest) {
    this._timeseriesRequest.internalValue = value;
  }
  public resetTimeseriesRequest() {
    this._timeseriesRequest.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeseriesRequestInput() {
    return this._timeseriesRequest.internalValue;
  }

  // treemap_request - computed: false, optional: true, required: false
  private _treemapRequest = new DashboardV2WidgetWildcardDefinitionRequestTreemapRequestOutputReference(this, "treemap_request");
  public get treemapRequest() {
    return this._treemapRequest;
  }
  public putTreemapRequest(value: DashboardV2WidgetWildcardDefinitionRequestTreemapRequest) {
    this._treemapRequest.internalValue = value;
  }
  public resetTreemapRequest() {
    this._treemapRequest.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get treemapRequestInput() {
    return this._treemapRequest.internalValue;
  }
}

export class DashboardV2WidgetWildcardDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetWildcardDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetWildcardDefinitionRequestOutputReference {
    return new DashboardV2WidgetWildcardDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetWildcardDefinitionSpecification {
  /**
  * The Vega or Vega-Lite specification as a JSON string. Use `jsonencode()` to encode the specification.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#contents DashboardV2#contents}
  */
  readonly contents: string;
  /**
  * The type of specification (Vega or Vega-Lite). Valid values are `vega`, `vega-lite`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetWildcardDefinitionSpecificationToTerraform(struct?: DashboardV2WidgetWildcardDefinitionSpecificationOutputReference | DashboardV2WidgetWildcardDefinitionSpecification): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    contents: cdktn.stringToTerraform(struct!.contents),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function dashboardV2WidgetWildcardDefinitionSpecificationToHclTerraform(struct?: DashboardV2WidgetWildcardDefinitionSpecificationOutputReference | DashboardV2WidgetWildcardDefinitionSpecification): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    contents: {
      value: cdktn.stringToHclTerraform(struct!.contents),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetWildcardDefinitionSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetWildcardDefinitionSpecification | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contents !== undefined) {
      hasAnyValues = true;
      internalValueResult.contents = this._contents;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetWildcardDefinitionSpecification | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._contents = undefined;
      this._type = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._contents = value.contents;
      this._type = value.type;
    }
  }

  // contents - computed: false, optional: false, required: true
  private _contents?: string; 
  public get contents() {
    return this.getStringAttribute('contents');
  }
  public set contents(value: string) {
    this._contents = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contentsInput() {
    return this._contents;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface DashboardV2WidgetWildcardDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetWildcardDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetWildcardDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetWildcardDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetWildcardDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetWildcardDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetWildcardDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetWildcardDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetWildcardDefinitionTimeLive;
}

export function dashboardV2WidgetWildcardDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetWildcardDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetWildcardDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetWildcardDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetWildcardDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_link DashboardV2#custom_link}
  */
  readonly customLink?: DashboardV2WidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetWildcardDefinitionRequest[] | cdktn.IResolvable;
  /**
  * specification block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#specification DashboardV2#specification}
  */
  readonly specification?: DashboardV2WidgetWildcardDefinitionSpecification;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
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
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(dashboardV2WidgetWildcardDefinitionRequestToTerraform, true)(struct!.request),
    specification: dashboardV2WidgetWildcardDefinitionSpecificationToTerraform(struct!.specification),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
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
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionCustomLinkList",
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
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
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
  private _customLink = new DashboardV2WidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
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
  public get customLinkInput(): DashboardV2WidgetWildcardDefinitionCustomLink[] | cdktn.IResolvable | undefined {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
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
  public get timeInput(): DashboardV2WidgetWildcardDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2Widget {
  /**
  * The ID of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#id DashboardV2#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: number;
  /**
  * alert_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alert_graph_definition DashboardV2#alert_graph_definition}
  */
  readonly alertGraphDefinition?: DashboardV2WidgetAlertGraphDefinition;
  /**
  * alert_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alert_value_definition DashboardV2#alert_value_definition}
  */
  readonly alertValueDefinition?: DashboardV2WidgetAlertValueDefinition;
  /**
  * bar_chart_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#bar_chart_definition DashboardV2#bar_chart_definition}
  */
  readonly barChartDefinition?: DashboardV2WidgetBarChartDefinition;
  /**
  * change_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#change_definition DashboardV2#change_definition}
  */
  readonly changeDefinition?: DashboardV2WidgetChangeDefinition;
  /**
  * check_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#check_status_definition DashboardV2#check_status_definition}
  */
  readonly checkStatusDefinition?: DashboardV2WidgetCheckStatusDefinition;
  /**
  * cohort_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cohort_definition DashboardV2#cohort_definition}
  */
  readonly cohortDefinition?: DashboardV2WidgetCohortDefinition;
  /**
  * distribution_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#distribution_definition DashboardV2#distribution_definition}
  */
  readonly distributionDefinition?: DashboardV2WidgetDistributionDefinition;
  /**
  * embedded_app_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#embedded_app_definition DashboardV2#embedded_app_definition}
  */
  readonly embeddedAppDefinition?: DashboardV2WidgetEmbeddedAppDefinition;
  /**
  * event_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_stream_definition DashboardV2#event_stream_definition}
  */
  readonly eventStreamDefinition?: DashboardV2WidgetEventStreamDefinition;
  /**
  * event_timeline_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_timeline_definition DashboardV2#event_timeline_definition}
  */
  readonly eventTimelineDefinition?: DashboardV2WidgetEventTimelineDefinition;
  /**
  * free_text_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#free_text_definition DashboardV2#free_text_definition}
  */
  readonly freeTextDefinition?: DashboardV2WidgetFreeTextDefinition;
  /**
  * funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#funnel_definition DashboardV2#funnel_definition}
  */
  readonly funnelDefinition?: DashboardV2WidgetFunnelDefinition;
  /**
  * geomap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#geomap_definition DashboardV2#geomap_definition}
  */
  readonly geomapDefinition?: DashboardV2WidgetGeomapDefinition;
  /**
  * group_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_definition DashboardV2#group_definition}
  */
  readonly groupDefinition?: DashboardV2WidgetGroupDefinition;
  /**
  * heatmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#heatmap_definition DashboardV2#heatmap_definition}
  */
  readonly heatmapDefinition?: DashboardV2WidgetHeatmapDefinition;
  /**
  * hostmap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hostmap_definition DashboardV2#hostmap_definition}
  */
  readonly hostmapDefinition?: DashboardV2WidgetHostmapDefinition;
  /**
  * iframe_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#iframe_definition DashboardV2#iframe_definition}
  */
  readonly iframeDefinition?: DashboardV2WidgetIframeDefinition;
  /**
  * image_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_definition DashboardV2#image_definition}
  */
  readonly imageDefinition?: DashboardV2WidgetImageDefinition;
  /**
  * list_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#list_stream_definition DashboardV2#list_stream_definition}
  */
  readonly listStreamDefinition?: DashboardV2WidgetListStreamDefinition;
  /**
  * log_stream_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_stream_definition DashboardV2#log_stream_definition}
  */
  readonly logStreamDefinition?: DashboardV2WidgetLogStreamDefinition;
  /**
  * manage_status_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#manage_status_definition DashboardV2#manage_status_definition}
  */
  readonly manageStatusDefinition?: DashboardV2WidgetManageStatusDefinition;
  /**
  * note_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#note_definition DashboardV2#note_definition}
  */
  readonly noteDefinition?: DashboardV2WidgetNoteDefinition;
  /**
  * point_plot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#point_plot_definition DashboardV2#point_plot_definition}
  */
  readonly pointPlotDefinition?: DashboardV2WidgetPointPlotDefinition;
  /**
  * powerpack_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#powerpack_definition DashboardV2#powerpack_definition}
  */
  readonly powerpackDefinition?: DashboardV2WidgetPowerpackDefinition;
  /**
  * product_analytics_funnel_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#product_analytics_funnel_definition DashboardV2#product_analytics_funnel_definition}
  */
  readonly productAnalyticsFunnelDefinition?: DashboardV2WidgetProductAnalyticsFunnelDefinition;
  /**
  * query_table_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_table_definition DashboardV2#query_table_definition}
  */
  readonly queryTableDefinition?: DashboardV2WidgetQueryTableDefinition;
  /**
  * query_value_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_value_definition DashboardV2#query_value_definition}
  */
  readonly queryValueDefinition?: DashboardV2WidgetQueryValueDefinition;
  /**
  * retention_curve_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_curve_definition DashboardV2#retention_curve_definition}
  */
  readonly retentionCurveDefinition?: DashboardV2WidgetRetentionCurveDefinition;
  /**
  * run_workflow_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#run_workflow_definition DashboardV2#run_workflow_definition}
  */
  readonly runWorkflowDefinition?: DashboardV2WidgetRunWorkflowDefinition;
  /**
  * sankey_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sankey_definition DashboardV2#sankey_definition}
  */
  readonly sankeyDefinition?: DashboardV2WidgetSankeyDefinition;
  /**
  * scatterplot_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scatterplot_definition DashboardV2#scatterplot_definition}
  */
  readonly scatterplotDefinition?: DashboardV2WidgetScatterplotDefinition;
  /**
  * service_level_objective_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service_level_objective_definition DashboardV2#service_level_objective_definition}
  */
  readonly serviceLevelObjectiveDefinition?: DashboardV2WidgetServiceLevelObjectiveDefinition;
  /**
  * servicemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#servicemap_definition DashboardV2#servicemap_definition}
  */
  readonly servicemapDefinition?: DashboardV2WidgetServicemapDefinition;
  /**
  * slo_list_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_list_definition DashboardV2#slo_list_definition}
  */
  readonly sloListDefinition?: DashboardV2WidgetSloListDefinition;
  /**
  * split_graph_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#split_graph_definition DashboardV2#split_graph_definition}
  */
  readonly splitGraphDefinition?: DashboardV2WidgetSplitGraphDefinition;
  /**
  * sunburst_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sunburst_definition DashboardV2#sunburst_definition}
  */
  readonly sunburstDefinition?: DashboardV2WidgetSunburstDefinition;
  /**
  * timeseries_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeseries_definition DashboardV2#timeseries_definition}
  */
  readonly timeseriesDefinition?: DashboardV2WidgetTimeseriesDefinition;
  /**
  * toplist_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#toplist_definition DashboardV2#toplist_definition}
  */
  readonly toplistDefinition?: DashboardV2WidgetToplistDefinition;
  /**
  * topology_map_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#topology_map_definition DashboardV2#topology_map_definition}
  */
  readonly topologyMapDefinition?: DashboardV2WidgetTopologyMapDefinition;
  /**
  * trace_service_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#trace_service_definition DashboardV2#trace_service_definition}
  */
  readonly traceServiceDefinition?: DashboardV2WidgetTraceServiceDefinition;
  /**
  * treemap_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#treemap_definition DashboardV2#treemap_definition}
  */
  readonly treemapDefinition?: DashboardV2WidgetTreemapDefinition;
  /**
  * widget_layout block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#widget_layout DashboardV2#widget_layout}
  */
  readonly widgetLayout?: DashboardV2WidgetWidgetLayout;
  /**
  * wildcard_definition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#wildcard_definition DashboardV2#wildcard_definition}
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
