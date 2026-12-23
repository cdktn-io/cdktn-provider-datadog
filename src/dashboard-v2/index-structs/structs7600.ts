/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { dashboardV2WidgetChangeDefinitionRequestQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestToTerraform,
dashboardV2WidgetChangeDefinitionRequestToHclTerraform,
dashboardV2WidgetChangeDefinitionToTerraform,
dashboardV2WidgetChangeDefinitionToHclTerraform,
DashboardV2WidgetChangeDefinitionOutputReference } from './structs400';
import { DashboardV2WidgetScatterplotDefinitionRequestYQueryApmDependencyStatsQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryApmMetricsQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryApmResourceStatsQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryCloudCostQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryEventQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryMetricQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryProcessQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryProductAnalyticsExtendedQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryRetentionQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQuerySloQuery,
DashboardV2WidgetScatterplotDefinitionRequestYQueryUserJourneyQuery,
dashboardV2WidgetScatterplotDefinitionRequestXToTerraform,
dashboardV2WidgetScatterplotDefinitionRequestXToHclTerraform,
DashboardV2WidgetScatterplotDefinitionRequestXOutputReference,
DashboardV2WidgetScatterplotDefinitionRequestYApmQuery,
DashboardV2WidgetScatterplotDefinitionRequestYFormula,
DashboardV2WidgetScatterplotDefinitionRequestYLogQuery,
DashboardV2WidgetScatterplotDefinitionRequestYProcessQuery,
DashboardV2WidgetScatterplotDefinitionRequestScatterplotTable,
dashboardV2WidgetScatterplotDefinitionRequestScatterplotTableToTerraform,
dashboardV2WidgetScatterplotDefinitionRequestScatterplotTableToHclTerraform,
DashboardV2WidgetScatterplotDefinitionRequestScatterplotTableList,
DashboardV2WidgetScatterplotDefinitionRequestX } from './structs7200';
import { dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference,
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
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference } from './structs0';
import { dashboardV2WidgetHeatmapDefinitionYaxisToTerraform,
dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform,
DashboardV2WidgetHeatmapDefinitionYaxisOutputReference,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform } from './structs5600';
import { DashboardV2WidgetScatterplotDefinitionCustomLink,
dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
export interface DashboardV2WidgetScatterplotDefinitionRequestYQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_dependency_stats_query DashboardV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_metrics_query DashboardV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_resource_stats_query DashboardV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cloud_cost_query DashboardV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_query DashboardV2#event_query}
  */
  readonly eventQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric_query DashboardV2#metric_query}
  */
  readonly metricQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#product_analytics_extended_query DashboardV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_query DashboardV2#retention_query}
  */
  readonly retentionQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query DashboardV2#slo_query}
  */
  readonly sloQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user_journey_query DashboardV2#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardV2WidgetScatterplotDefinitionRequestYQueryUserJourneyQuery;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYQueryToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYQueryToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQuery {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQuery {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupByToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiCompute {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYRumQuery {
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
  readonly computeQuery?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetScatterplotDefinitionRequestYRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQuery {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQuery {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiCompute {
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

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestYSecurityQuery {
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
  readonly computeQuery?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetScatterplotDefinitionRequestYSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequestY {
  /**
  * Aggregator used for the request. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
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
  readonly apmQuery?: DashboardV2WidgetScatterplotDefinitionRequestYApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetScatterplotDefinitionRequestYFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetScatterplotDefinitionRequestYLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetScatterplotDefinitionRequestYProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetScatterplotDefinitionRequestYQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetScatterplotDefinitionRequestYRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetScatterplotDefinitionRequestYSecurityQuery;
}

export function dashboardV2WidgetScatterplotDefinitionRequestYToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestXOutputReference | DashboardV2WidgetScatterplotDefinitionRequestY): any {
  return dashboardV2WidgetScatterplotDefinitionRequestXToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionRequestYToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestXOutputReference | DashboardV2WidgetScatterplotDefinitionRequestY): any {
  return dashboardV2WidgetScatterplotDefinitionRequestXToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionRequest {
  /**
  * scatterplot_table block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scatterplot_table DashboardV2#scatterplot_table}
  */
  readonly scatterplotTable?: DashboardV2WidgetScatterplotDefinitionRequestScatterplotTable[] | cdktn.IResolvable;
  /**
  * x block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#x DashboardV2#x}
  */
  readonly x?: DashboardV2WidgetScatterplotDefinitionRequestX;
  /**
  * y block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#y DashboardV2#y}
  */
  readonly y?: DashboardV2WidgetScatterplotDefinitionRequestY;
}

export function dashboardV2WidgetScatterplotDefinitionRequestToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestOutputReference | DashboardV2WidgetScatterplotDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    scatterplot_table: cdktn.listMapper(dashboardV2WidgetScatterplotDefinitionRequestScatterplotTableToTerraform, true)(struct!.scatterplotTable),
    x: dashboardV2WidgetScatterplotDefinitionRequestXToTerraform(struct!.x),
    y: dashboardV2WidgetScatterplotDefinitionRequestXToTerraform(struct!.y),
  }
}


export function dashboardV2WidgetScatterplotDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionRequestOutputReference | DashboardV2WidgetScatterplotDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    scatterplot_table: {
      value: cdktn.listMapperHcl(dashboardV2WidgetScatterplotDefinitionRequestScatterplotTableToHclTerraform, true)(struct!.scatterplotTable),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetScatterplotDefinitionRequestScatterplotTableList",
    },
    x: {
      value: dashboardV2WidgetScatterplotDefinitionRequestXToHclTerraform(struct!.x),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetScatterplotDefinitionRequestXList",
    },
    y: {
      value: dashboardV2WidgetScatterplotDefinitionRequestXToHclTerraform(struct!.y),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetScatterplotDefinitionRequestXList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetScatterplotDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetScatterplotDefinitionRequest | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._scatterplotTable?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.scatterplotTable = this._scatterplotTable?.internalValue;
    }
    if (this._x?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.x = this._x?.internalValue;
    }
    if (this._y?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.y = this._y?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetScatterplotDefinitionRequest | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._scatterplotTable.internalValue = undefined;
      this._x.internalValue = undefined;
      this._y.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._scatterplotTable.internalValue = value.scatterplotTable;
      this._x.internalValue = value.x;
      this._y.internalValue = value.y;
    }
  }

  // scatterplot_table - computed: false, optional: true, required: false
  private _scatterplotTable = new DashboardV2WidgetScatterplotDefinitionRequestScatterplotTableList(this, "scatterplot_table", false);
  public get scatterplotTable() {
    return this._scatterplotTable;
  }
  public putScatterplotTable(value: DashboardV2WidgetScatterplotDefinitionRequestScatterplotTable[] | cdktn.IResolvable) {
    this._scatterplotTable.internalValue = value;
  }
  public resetScatterplotTable() {
    this._scatterplotTable.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scatterplotTableInput() {
    return this._scatterplotTable.internalValue;
  }

  // x - computed: false, optional: true, required: false
  private _x = new DashboardV2WidgetScatterplotDefinitionRequestXOutputReference(this, "x");
  public get x() {
    return this._x;
  }
  public putX(value: DashboardV2WidgetScatterplotDefinitionRequestX) {
    this._x.internalValue = value;
  }
  public resetX() {
    this._x.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get xInput() {
    return this._x.internalValue;
  }

  // y - computed: false, optional: true, required: false
  private _y = new DashboardV2WidgetScatterplotDefinitionRequestXOutputReference(this, "y");
  public get y() {
    return this._y;
  }
  public putY(value: DashboardV2WidgetScatterplotDefinitionRequestY) {
    this._y.internalValue = value;
  }
  public resetY() {
    this._y.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get yInput(): DashboardV2WidgetScatterplotDefinitionRequestY | undefined {
    return this._y.internalValue;
  }
}
export interface DashboardV2WidgetScatterplotDefinitionTimeFixed {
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

export function dashboardV2WidgetScatterplotDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetScatterplotDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetScatterplotDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionTimeLive {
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

export function dashboardV2WidgetScatterplotDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetScatterplotDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetScatterplotDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetScatterplotDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetScatterplotDefinitionTimeLive;
}

export function dashboardV2WidgetScatterplotDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetScatterplotDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetScatterplotDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionXaxis {
  /**
  * Set to `true` to include zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#include_zero DashboardV2#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * The label of the axis to display on the graph. Only usable on Scatterplot Widgets.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * Specifies the maximum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#max DashboardV2#max}
  */
  readonly max?: string;
  /**
  * Specifies the minimum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#min DashboardV2#min}
  */
  readonly min?: string;
  /**
  * Specifies the scale type. Possible values are `linear`, `log`, `sqrt`, and `pow##` (for example `pow2` or `pow0.5`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scale DashboardV2#scale}
  */
  readonly scale?: string;
}

export function dashboardV2WidgetScatterplotDefinitionXaxisToTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetScatterplotDefinitionXaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionXaxisToHclTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetScatterplotDefinitionXaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinitionYaxis {
  /**
  * Set to `true` to include zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#include_zero DashboardV2#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * The label of the axis to display on the graph. Only usable on Scatterplot Widgets.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * Specifies the maximum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#max DashboardV2#max}
  */
  readonly max?: string;
  /**
  * Specifies the minimum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#min DashboardV2#min}
  */
  readonly min?: string;
  /**
  * Specifies the scale type. Possible values are `linear`, `log`, `sqrt`, and `pow##` (for example `pow2` or `pow0.5`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scale DashboardV2#scale}
  */
  readonly scale?: string;
}

export function dashboardV2WidgetScatterplotDefinitionYaxisToTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetScatterplotDefinitionYaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct);
}

export function dashboardV2WidgetScatterplotDefinitionYaxisToHclTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetScatterplotDefinitionYaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct);
}
export interface DashboardV2WidgetScatterplotDefinition {
  /**
  * List of groups used for colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#color_by_groups DashboardV2#color_by_groups}
  */
  readonly colorByGroups?: string[];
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
  readonly customLink?: DashboardV2WidgetScatterplotDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetScatterplotDefinitionRequest;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetScatterplotDefinitionTime;
  /**
  * xaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#xaxis DashboardV2#xaxis}
  */
  readonly xaxis?: DashboardV2WidgetScatterplotDefinitionXaxis;
  /**
  * yaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#yaxis DashboardV2#yaxis}
  */
  readonly yaxis?: DashboardV2WidgetScatterplotDefinitionYaxis;
}

export function dashboardV2WidgetScatterplotDefinitionToTerraform(struct?: DashboardV2WidgetScatterplotDefinitionOutputReference | DashboardV2WidgetScatterplotDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    color_by_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.colorByGroups),
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: dashboardV2WidgetScatterplotDefinitionRequestToTerraform(struct!.request),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
    xaxis: dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct!.xaxis),
    yaxis: dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct!.yaxis),
  }
}


export function dashboardV2WidgetScatterplotDefinitionToHclTerraform(struct?: DashboardV2WidgetScatterplotDefinitionOutputReference | DashboardV2WidgetScatterplotDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    color_by_groups: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.colorByGroups),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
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
      value: dashboardV2WidgetScatterplotDefinitionRequestToHclTerraform(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetScatterplotDefinitionRequestList",
    },
    time: {
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
    xaxis: {
      value: dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct!.xaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionYaxisList",
    },
    yaxis: {
      value: dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct!.yaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionYaxisList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetScatterplotDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetScatterplotDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._colorByGroups !== undefined) {
      hasAnyValues = true;
      internalValueResult.colorByGroups = this._colorByGroups;
    }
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
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    if (this._xaxis?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.xaxis = this._xaxis?.internalValue;
    }
    if (this._yaxis?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.yaxis = this._yaxis?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetScatterplotDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._colorByGroups = undefined;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._request.internalValue = undefined;
      this._time.internalValue = undefined;
      this._xaxis.internalValue = undefined;
      this._yaxis.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._colorByGroups = value.colorByGroups;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._request.internalValue = value.request;
      this._time.internalValue = value.time;
      this._xaxis.internalValue = value.xaxis;
      this._yaxis.internalValue = value.yaxis;
    }
  }

  // color_by_groups - computed: false, optional: true, required: false
  private _colorByGroups?: string[]; 
  public get colorByGroups() {
    return this.getListAttribute('color_by_groups');
  }
  public set colorByGroups(value: string[]) {
    this._colorByGroups = value;
  }
  public resetColorByGroups() {
    this._colorByGroups = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get colorByGroupsInput() {
    return this._colorByGroups;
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
  public putCustomLink(value: DashboardV2WidgetScatterplotDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardV2WidgetScatterplotDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardV2WidgetScatterplotDefinitionRequestOutputReference(this, "request");
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetScatterplotDefinitionRequest) {
    this._request.internalValue = value;
  }
  public resetRequest() {
    this._request.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetScatterplotDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetScatterplotDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // xaxis - computed: false, optional: true, required: false
  private _xaxis = new DashboardV2WidgetHeatmapDefinitionYaxisOutputReference(this, "xaxis");
  public get xaxis() {
    return this._xaxis;
  }
  public putXaxis(value: DashboardV2WidgetScatterplotDefinitionXaxis) {
    this._xaxis.internalValue = value;
  }
  public resetXaxis() {
    this._xaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get xaxisInput(): DashboardV2WidgetScatterplotDefinitionXaxis | undefined {
    return this._xaxis.internalValue;
  }

  // yaxis - computed: false, optional: true, required: false
  private _yaxis = new DashboardV2WidgetHeatmapDefinitionYaxisOutputReference(this, "yaxis");
  public get yaxis() {
    return this._yaxis;
  }
  public putYaxis(value: DashboardV2WidgetScatterplotDefinitionYaxis) {
    this._yaxis.internalValue = value;
  }
  public resetYaxis() {
    this._yaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get yaxisInput(): DashboardV2WidgetScatterplotDefinitionYaxis | undefined {
    return this._yaxis.internalValue;
  }
}
export interface DashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixed {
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

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetServiceLevelObjectiveDefinitionTimeLive {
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

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetServiceLevelObjectiveDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetServiceLevelObjectiveDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetServiceLevelObjectiveDefinitionTimeLive;
}

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetServiceLevelObjectiveDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetServiceLevelObjectiveDefinition {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * The global time target of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#global_time_target DashboardV2#global_time_target}
  */
  readonly globalTimeTarget?: string;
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
  * Whether to show the error budget or not.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#show_error_budget DashboardV2#show_error_budget}
  */
  readonly showErrorBudget?: boolean | cdktn.IResolvable;
  /**
  * The ID of the service level objective used by the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * A list of time windows to display in the widget. Valid values are `7d`, `30d`, `90d`, `week_to_date`, `previous_week`, `month_to_date`, `previous_month`, `global_time`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_windows DashboardV2#time_windows}
  */
  readonly timeWindows: string[];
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
  * The view mode for the widget. Valid values are `overall`, `component`, `both`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#view_mode DashboardV2#view_mode}
  */
  readonly viewMode: string;
  /**
  * The type of view to use when displaying the widget. Only `detail` is supported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#view_type DashboardV2#view_type}
  */
  readonly viewType: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetServiceLevelObjectiveDefinitionTime;
}

export function dashboardV2WidgetServiceLevelObjectiveDefinitionToTerraform(struct?: DashboardV2WidgetServiceLevelObjectiveDefinitionOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    additional_query_filters: cdktn.stringToTerraform(struct!.additionalQueryFilters),
    description: cdktn.stringToTerraform(struct!.description),
    global_time_target: cdktn.stringToTerraform(struct!.globalTimeTarget),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    show_error_budget: cdktn.booleanToTerraform(struct!.showErrorBudget),
    slo_id: cdktn.stringToTerraform(struct!.sloId),
    time_windows: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.timeWindows),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    view_mode: cdktn.stringToTerraform(struct!.viewMode),
    view_type: cdktn.stringToTerraform(struct!.viewType),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetServiceLevelObjectiveDefinitionToHclTerraform(struct?: DashboardV2WidgetServiceLevelObjectiveDefinitionOutputReference | DashboardV2WidgetServiceLevelObjectiveDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    additional_query_filters: {
      value: cdktn.stringToHclTerraform(struct!.additionalQueryFilters),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    global_time_target: {
      value: cdktn.stringToHclTerraform(struct!.globalTimeTarget),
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
    show_error_budget: {
      value: cdktn.booleanToHclTerraform(struct!.showErrorBudget),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    slo_id: {
      value: cdktn.stringToHclTerraform(struct!.sloId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    time_windows: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.timeWindows),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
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
    view_mode: {
      value: cdktn.stringToHclTerraform(struct!.viewMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    view_type: {
      value: cdktn.stringToHclTerraform(struct!.viewType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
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

export class DashboardV2WidgetServiceLevelObjectiveDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetServiceLevelObjectiveDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._additionalQueryFilters !== undefined) {
      hasAnyValues = true;
      internalValueResult.additionalQueryFilters = this._additionalQueryFilters;
    }
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._globalTimeTarget !== undefined) {
      hasAnyValues = true;
      internalValueResult.globalTimeTarget = this._globalTimeTarget;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._showErrorBudget !== undefined) {
      hasAnyValues = true;
      internalValueResult.showErrorBudget = this._showErrorBudget;
    }
    if (this._sloId !== undefined) {
      hasAnyValues = true;
      internalValueResult.sloId = this._sloId;
    }
    if (this._timeWindows !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeWindows = this._timeWindows;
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
    if (this._viewMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.viewMode = this._viewMode;
    }
    if (this._viewType !== undefined) {
      hasAnyValues = true;
      internalValueResult.viewType = this._viewType;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetServiceLevelObjectiveDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._additionalQueryFilters = undefined;
      this._description = undefined;
      this._globalTimeTarget = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._showErrorBudget = undefined;
      this._sloId = undefined;
      this._timeWindows = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._viewMode = undefined;
      this._viewType = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._additionalQueryFilters = value.additionalQueryFilters;
      this._description = value.description;
      this._globalTimeTarget = value.globalTimeTarget;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._showErrorBudget = value.showErrorBudget;
      this._sloId = value.sloId;
      this._timeWindows = value.timeWindows;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._viewMode = value.viewMode;
      this._viewType = value.viewType;
      this._time.internalValue = value.time;
    }
  }

  // additional_query_filters - computed: false, optional: true, required: false
  private _additionalQueryFilters?: string; 
  public get additionalQueryFilters() {
    return this.getStringAttribute('additional_query_filters');
  }
  public set additionalQueryFilters(value: string) {
    this._additionalQueryFilters = value;
  }
  public resetAdditionalQueryFilters() {
    this._additionalQueryFilters = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get additionalQueryFiltersInput() {
    return this._additionalQueryFilters;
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

  // global_time_target - computed: false, optional: true, required: false
  private _globalTimeTarget?: string; 
  public get globalTimeTarget() {
    return this.getStringAttribute('global_time_target');
  }
  public set globalTimeTarget(value: string) {
    this._globalTimeTarget = value;
  }
  public resetGlobalTimeTarget() {
    this._globalTimeTarget = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get globalTimeTargetInput() {
    return this._globalTimeTarget;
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

  // show_error_budget - computed: false, optional: true, required: false
  private _showErrorBudget?: boolean | cdktn.IResolvable; 
  public get showErrorBudget() {
    return this.getBooleanAttribute('show_error_budget');
  }
  public set showErrorBudget(value: boolean | cdktn.IResolvable) {
    this._showErrorBudget = value;
  }
  public resetShowErrorBudget() {
    this._showErrorBudget = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get showErrorBudgetInput() {
    return this._showErrorBudget;
  }

  // slo_id - computed: false, optional: false, required: true
  private _sloId?: string; 
  public get sloId() {
    return this.getStringAttribute('slo_id');
  }
  public set sloId(value: string) {
    this._sloId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sloIdInput() {
    return this._sloId;
  }

  // time_windows - computed: false, optional: false, required: true
  private _timeWindows?: string[]; 
  public get timeWindows() {
    return this.getListAttribute('time_windows');
  }
  public set timeWindows(value: string[]) {
    this._timeWindows = value;
  }
  // Temporarily expose input value. Use with caution.
  public get timeWindowsInput() {
    return this._timeWindows;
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

  // view_mode - computed: false, optional: false, required: true
  private _viewMode?: string; 
  public get viewMode() {
    return this.getStringAttribute('view_mode');
  }
  public set viewMode(value: string) {
    this._viewMode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get viewModeInput() {
    return this._viewMode;
  }

  // view_type - computed: false, optional: false, required: true
  private _viewType?: string; 
  public get viewType() {
    return this.getStringAttribute('view_type');
  }
  public set viewType(value: string) {
    this._viewType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get viewTypeInput() {
    return this._viewType;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetServiceLevelObjectiveDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetServiceLevelObjectiveDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetServicemapDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetServicemapDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetServicemapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetServicemapDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetServicemapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetServicemapDefinitionTimeFixed {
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

export function dashboardV2WidgetServicemapDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetServicemapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetServicemapDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetServicemapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetServicemapDefinitionTimeLive {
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

export function dashboardV2WidgetServicemapDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetServicemapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetServicemapDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetServicemapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetServicemapDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetServicemapDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetServicemapDefinitionTimeLive;
}

export function dashboardV2WidgetServicemapDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetServicemapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetServicemapDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetServicemapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetServicemapDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Your environment and primary tag (or `*` if enabled for your account).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters: string[];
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
  * The ID of the service to map.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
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
  readonly customLink?: DashboardV2WidgetServicemapDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetServicemapDefinitionTime;
}

export function dashboardV2WidgetServicemapDefinitionToTerraform(struct?: DashboardV2WidgetServicemapDefinitionOutputReference | DashboardV2WidgetServicemapDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    filters: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.filters),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    service: cdktn.stringToTerraform(struct!.service),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetServicemapDefinitionToHclTerraform(struct?: DashboardV2WidgetServicemapDefinitionOutputReference | DashboardV2WidgetServicemapDefinition): any {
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
    filters: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.filters),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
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
    service: {
      value: cdktn.stringToHclTerraform(struct!.service),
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

export class DashboardV2WidgetServicemapDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetServicemapDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._filters !== undefined) {
      hasAnyValues = true;
      internalValueResult.filters = this._filters;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._service !== undefined) {
      hasAnyValues = true;
      internalValueResult.service = this._service;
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
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetServicemapDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._filters = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._service = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._filters = value.filters;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._service = value.service;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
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

  // filters - computed: false, optional: false, required: true
  private _filters?: string[]; 
  public get filters() {
    return this.getListAttribute('filters');
  }
  public set filters(value: string[]) {
    this._filters = value;
  }
  // Temporarily expose input value. Use with caution.
  public get filtersInput() {
    return this._filters;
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

  // service - computed: false, optional: false, required: true
  private _service?: string; 
  public get service() {
    return this.getStringAttribute('service');
  }
  public set service(value: string) {
    this._service = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceInput() {
    return this._service;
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
  public putCustomLink(value: DashboardV2WidgetServicemapDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardV2WidgetServicemapDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetServicemapDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetServicemapDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetSloListDefinitionRequestQuerySort {
  /**
  * The facet path for the column.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#column DashboardV2#column}
  */
  readonly column: string;
  /**
  * This field has no effect and is not sent to the Datadog API. **Deprecated.** This field has no effect and will be removed in a future release.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetSloListDefinitionRequestQuerySortToTerraform(struct?: DashboardV2WidgetSloListDefinitionRequestQuerySort | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column: cdktn.stringToTerraform(struct!.column),
    description: cdktn.stringToTerraform(struct!.description),
    order: cdktn.stringToTerraform(struct!.order),
  }
}


export function dashboardV2WidgetSloListDefinitionRequestQuerySortToHclTerraform(struct?: DashboardV2WidgetSloListDefinitionRequestQuerySort | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column: {
      value: cdktn.stringToHclTerraform(struct!.column),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    order: {
      value: cdktn.stringToHclTerraform(struct!.order),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetSloListDefinitionRequestQuerySortOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetSloListDefinitionRequestQuerySort | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._column !== undefined) {
      hasAnyValues = true;
      internalValueResult.column = this._column;
    }
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._order !== undefined) {
      hasAnyValues = true;
      internalValueResult.order = this._order;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetSloListDefinitionRequestQuerySort | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._column = undefined;
      this._description = undefined;
      this._order = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._column = value.column;
      this._description = value.description;
      this._order = value.order;
    }
  }

  // column - computed: false, optional: false, required: true
  private _column?: string; 
  public get column() {
    return this.getStringAttribute('column');
  }
  public set column(value: string) {
    this._column = value;
  }
  // Temporarily expose input value. Use with caution.
  public get columnInput() {
    return this._column;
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

  // order - computed: false, optional: false, required: true
  private _order?: string; 
  public get order() {
    return this.getStringAttribute('order');
  }
  public set order(value: string) {
    this._order = value;
  }
  // Temporarily expose input value. Use with caution.
  public get orderInput() {
    return this._order;
  }
}

export class DashboardV2WidgetSloListDefinitionRequestQuerySortList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetSloListDefinitionRequestQuerySort[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetSloListDefinitionRequestQuerySortOutputReference {
    return new DashboardV2WidgetSloListDefinitionRequestQuerySortOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetSloListDefinitionRequestQuery {
  /**
  * Maximum number of results to display in the table. Defaults to `100`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Widget query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_string DashboardV2#query_string}
  */
  readonly queryString: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSloListDefinitionRequestQuerySort[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSloListDefinitionRequestQueryToTerraform(struct?: DashboardV2WidgetSloListDefinitionRequestQueryOutputReference | DashboardV2WidgetSloListDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    limit: cdktn.numberToTerraform(struct!.limit),
    query_string: cdktn.stringToTerraform(struct!.queryString),
    sort: cdktn.listMapper(dashboardV2WidgetSloListDefinitionRequestQuerySortToTerraform, true)(struct!.sort),
  }
}


export function dashboardV2WidgetSloListDefinitionRequestQueryToHclTerraform(struct?: DashboardV2WidgetSloListDefinitionRequestQueryOutputReference | DashboardV2WidgetSloListDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    limit: {
      value: cdktn.numberToHclTerraform(struct!.limit),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    query_string: {
      value: cdktn.stringToHclTerraform(struct!.queryString),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sort: {
      value: cdktn.listMapperHcl(dashboardV2WidgetSloListDefinitionRequestQuerySortToHclTerraform, true)(struct!.sort),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSloListDefinitionRequestQuerySortList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetSloListDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetSloListDefinitionRequestQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._queryString !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryString = this._queryString;
    }
    if (this._sort?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sort = this._sort?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetSloListDefinitionRequestQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._limit = undefined;
      this._queryString = undefined;
      this._sort.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._limit = value.limit;
      this._queryString = value.queryString;
      this._sort.internalValue = value.sort;
    }
  }

  // limit - computed: false, optional: true, required: false
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  public resetLimit() {
    this._limit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // query_string - computed: false, optional: false, required: true
  private _queryString?: string; 
  public get queryString() {
    return this.getStringAttribute('query_string');
  }
  public set queryString(value: string) {
    this._queryString = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryStringInput() {
    return this._queryString;
  }

  // sort - computed: false, optional: true, required: false
  private _sort = new DashboardV2WidgetSloListDefinitionRequestQuerySortList(this, "sort", false);
  public get sort() {
    return this._sort;
  }
  public putSort(value: DashboardV2WidgetSloListDefinitionRequestQuerySort[] | cdktn.IResolvable) {
    this._sort.internalValue = value;
  }
  public resetSort() {
    this._sort.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sortInput() {
    return this._sort.internalValue;
  }
}
export interface DashboardV2WidgetSloListDefinitionRequest {
  /**
  * This field has no effect and is not sent to the Datadog API. **Deprecated.** This field has no effect and will be removed in a future release.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * The request type for the SLO List request. Valid values are `slo_list`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request_type DashboardV2#request_type}
  */
  readonly requestType: string;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetSloListDefinitionRequestQuery;
}

export function dashboardV2WidgetSloListDefinitionRequestToTerraform(struct?: DashboardV2WidgetSloListDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    query: dashboardV2WidgetSloListDefinitionRequestQueryToTerraform(struct!.query),
  }
}


export function dashboardV2WidgetSloListDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetSloListDefinitionRequest | cdktn.IResolvable): any {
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
    request_type: {
      value: cdktn.stringToHclTerraform(struct!.requestType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query: {
      value: dashboardV2WidgetSloListDefinitionRequestQueryToHclTerraform(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSloListDefinitionRequestQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetSloListDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetSloListDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._requestType !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestType = this._requestType;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetSloListDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._description = undefined;
      this._requestType = undefined;
      this._query.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._description = value.description;
      this._requestType = value.requestType;
      this._query.internalValue = value.query;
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

  // request_type - computed: false, optional: false, required: true
  private _requestType?: string; 
  public get requestType() {
    return this.getStringAttribute('request_type');
  }
  public set requestType(value: string) {
    this._requestType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get requestTypeInput() {
    return this._requestType;
  }

  // query - computed: false, optional: false, required: true
  private _query = new DashboardV2WidgetSloListDefinitionRequestQueryOutputReference(this, "query");
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetSloListDefinitionRequestQuery) {
    this._query.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }
}

export class DashboardV2WidgetSloListDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetSloListDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetSloListDefinitionRequestOutputReference {
    return new DashboardV2WidgetSloListDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetSloListDefinitionTimeFixed {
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

export function dashboardV2WidgetSloListDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetSloListDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetSloListDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetSloListDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetSloListDefinitionTimeLive {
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

export function dashboardV2WidgetSloListDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetSloListDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetSloListDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetSloListDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetSloListDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetSloListDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetSloListDefinitionTimeLive;
}

export function dashboardV2WidgetSloListDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetSloListDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetSloListDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetSloListDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetSloListDefinition {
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
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request: DashboardV2WidgetSloListDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetSloListDefinitionTime;
}

export function dashboardV2WidgetSloListDefinitionToTerraform(struct?: DashboardV2WidgetSloListDefinitionOutputReference | DashboardV2WidgetSloListDefinition): any {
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
    request: cdktn.listMapper(dashboardV2WidgetSloListDefinitionRequestToTerraform, true)(struct!.request),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetSloListDefinitionToHclTerraform(struct?: DashboardV2WidgetSloListDefinitionOutputReference | DashboardV2WidgetSloListDefinition): any {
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
    request: {
      value: cdktn.listMapperHcl(dashboardV2WidgetSloListDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetSloListDefinitionRequestList",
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

export class DashboardV2WidgetSloListDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetSloListDefinition | undefined {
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
    if (this._request?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.request = this._request?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetSloListDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._request.internalValue = undefined;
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
      this._request.internalValue = value.request;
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

  // request - computed: false, optional: false, required: true
  private _request = new DashboardV2WidgetSloListDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetSloListDefinitionRequest[] | cdktn.IResolvable) {
    this._request.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetSloListDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetSloListDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBySortQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiCompute {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQuery {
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
  readonly computeQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#trend_type DashboardV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#y_scale DashboardV2#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette_index DashboardV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode DashboardV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula_expression DashboardV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode_options DashboardV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaStyle;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormulaToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiCompute {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQuery {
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
  readonly computeQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_by DashboardV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_by DashboardV2#search_by}
  */
  readonly searchBy?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_entity DashboardV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_condition DashboardV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cohort_criteria DashboardV2#cohort_criteria}
  */
  readonly cohortCriteria: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_criteria DashboardV2#return_criteria}
  */
  readonly returnCriteria?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_mode DashboardV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#measure DashboardV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query_type DashboardV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operator DashboardV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#graph_filter DashboardV2#graph_filter}
  */
  readonly graphFilter?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary DashboardV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#secondary DashboardV2#secondary}
  */
  readonly secondary?: string[];
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#expression DashboardV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#node_objects DashboardV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#step_aliases DashboardV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#join_keys DashboardV2#join_keys}
  */
  readonly joinKeys?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_dependency_stats_query DashboardV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_metrics_query DashboardV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_resource_stats_query DashboardV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cloud_cost_query DashboardV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_query DashboardV2#event_query}
  */
  readonly eventQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric_query DashboardV2#metric_query}
  */
  readonly metricQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#product_analytics_extended_query DashboardV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_query DashboardV2#retention_query}
  */
  readonly retentionQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query DashboardV2#slo_query}
  */
  readonly sloQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user_journey_query DashboardV2#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryUserJourneyQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQueryToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiCompute {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQuery {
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
  readonly computeQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiCompute {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQuery {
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
  readonly computeQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequest {
  /**
  * Whether to show absolute or relative change. Valid values are `absolute`, `relative`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#change_type DashboardV2#change_type}
  */
  readonly changeType?: string;
  /**
  * Choose from when to compare current data to. Valid values are `hour_before`, `day_before`, `week_before`, `month_before`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compare_to DashboardV2#compare_to}
  */
  readonly compareTo?: string;
  /**
  * A Boolean indicating whether an increase in the value is good (displayed in green) or not (displayed in red).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#increase_good DashboardV2#increase_good}
  */
  readonly increaseGood?: boolean | cdktn.IResolvable;
  /**
  * What to order by. Valid values are `change`, `name`, `present`, `past`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order_by DashboardV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * Widget sorting method. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order_dir DashboardV2#order_dir}
  */
  readonly orderDir?: string;
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * If set to `true`, displays the current value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#show_present DashboardV2#show_present}
  */
  readonly showPresent?: boolean | cdktn.IResolvable;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_query DashboardV2#apm_query}
  */
  readonly apmQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestSecurityQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequest | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequest | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixed {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLive {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeLive;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinition {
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
  readonly customLink?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionTime;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionToTerraform(struct?: DashboardV2WidgetChangeDefinitionOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinition): any {
  return dashboardV2WidgetChangeDefinitionToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinitionToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionChangeDefinition): any {
  return dashboardV2WidgetChangeDefinitionToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#trend_type DashboardV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#y_scale DashboardV2#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette_index DashboardV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode DashboardV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula_expression DashboardV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode_options DashboardV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaStyle;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormulaToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQuery {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBy {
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
  readonly sortQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiCompute {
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

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQuery {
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
  readonly computeQuery?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_entity DashboardV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_condition DashboardV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cohort_criteria DashboardV2#cohort_criteria}
  */
  readonly cohortCriteria: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_criteria DashboardV2#return_criteria}
  */
  readonly returnCriteria?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuerySearch;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_mode DashboardV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#measure DashboardV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query_type DashboardV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQuerySloQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQuerySloQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetSplitGraphDefinitionSourceWidgetDefinitionGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
