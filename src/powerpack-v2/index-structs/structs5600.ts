/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryList,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference,
powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference,
powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference,
powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform,
powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference,
powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform,
powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform,
PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform } from './structs400';
import { PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters,
PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryCompute,
PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryGroupBy,
PowerpackV2WidgetHeatmapDefinitionRequestQueryApmDependencyStatsQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryApmMetricsQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryApmResourceStatsQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryCloudCostQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryEventQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryMetricQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryProcessQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryProductAnalyticsExtendedQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQueryRetentionQuery,
PowerpackV2WidgetHeatmapDefinitionRequestQuerySloQuery,
PowerpackV2WidgetHeatmapDefinitionRequestApmQuery,
PowerpackV2WidgetHeatmapDefinitionRequestFormula,
PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequest,
powerpackV2WidgetHeatmapDefinitionRequestHistogramRequestToTerraform,
powerpackV2WidgetHeatmapDefinitionRequestHistogramRequestToHclTerraform,
PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequestOutputReference,
PowerpackV2WidgetHeatmapDefinitionRequestLogQuery,
PowerpackV2WidgetHeatmapDefinitionRequestProcessQuery,
PowerpackV2WidgetHeatmapDefinitionCustomLink,
PowerpackV2WidgetHeatmapDefinitionEvent,
powerpackV2WidgetHeatmapDefinitionEventToTerraform,
powerpackV2WidgetHeatmapDefinitionEventToHclTerraform,
PowerpackV2WidgetHeatmapDefinitionEventList,
PowerpackV2WidgetHeatmapDefinitionMarker,
powerpackV2WidgetHeatmapDefinitionMarkerToTerraform,
powerpackV2WidgetHeatmapDefinitionMarkerToHclTerraform,
PowerpackV2WidgetHeatmapDefinitionMarkerList } from './structs5200';
import { powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
import { powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaList,
powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
powerpackV2WidgetChangeDefinitionCustomLinkToTerraform,
powerpackV2WidgetChangeDefinitionCustomLinkToHclTerraform,
PowerpackV2WidgetChangeDefinitionCustomLinkList,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaLimitToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaStyleToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference } from './structs0';
import { powerpackV2WidgetNoteDefinitionTimeFixedToTerraform,
powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference,
powerpackV2WidgetNoteDefinitionTimeLiveToTerraform,
powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference,
powerpackV2WidgetNoteDefinitionTimeToTerraform,
powerpackV2WidgetNoteDefinitionTimeToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeOutputReference } from './structs6400';
import { powerpackV2WidgetHostmapDefinitionRequestGroupByToTerraform,
powerpackV2WidgetHostmapDefinitionRequestGroupByToHclTerraform,
powerpackV2WidgetHostmapDefinitionRequestStyleToTerraform,
powerpackV2WidgetHostmapDefinitionRequestStyleToHclTerraform,
PowerpackV2WidgetHostmapDefinitionRequestStyleOutputReference,
PowerpackV2WidgetHostmapDefinitionRequestGroupByList } from './structs6000';
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operator PowerpackV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#graph_filter PowerpackV2#graph_filter}
  */
  readonly graphFilter?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary PowerpackV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#secondary PowerpackV2#secondary}
  */
  readonly secondary?: string[];
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#expression PowerpackV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_objects PowerpackV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#step_aliases PowerpackV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#join_keys PowerpackV2#join_keys}
  */
  readonly joinKeys?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuerySearch;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_dependency_stats_query PowerpackV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cloud_cost_query PowerpackV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#product_analytics_extended_query PowerpackV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_query PowerpackV2#retention_query}
  */
  readonly retentionQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query PowerpackV2#slo_query}
  */
  readonly sloQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user_journey_query PowerpackV2#user_journey_query}
  */
  readonly userJourneyQuery?: PowerpackV2WidgetHeatmapDefinitionRequestQueryUserJourneyQuery;
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestQueryToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBySortQuery;
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupByToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetHeatmapDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestRumQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupByToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionRequestSecurityQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionRequestStyle {
  /**
  * How to order series. Valid values are `tags`, `values`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order_by PowerpackV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette?: string;
}

export function powerpackV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    order_by: cdktn.stringToTerraform(struct!.orderBy),
    palette: cdktn.stringToTerraform(struct!.palette),
  }
}


export function powerpackV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetHeatmapDefinitionRequestStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    order_by: {
      value: cdktn.stringToHclTerraform(struct!.orderBy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    palette: {
      value: cdktn.stringToHclTerraform(struct!.palette),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetHeatmapDefinitionRequestStyle | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._orderBy !== undefined) {
      hasAnyValues = true;
      internalValueResult.orderBy = this._orderBy;
    }
    if (this._palette !== undefined) {
      hasAnyValues = true;
      internalValueResult.palette = this._palette;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHeatmapDefinitionRequestStyle | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._orderBy = undefined;
      this._palette = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._orderBy = value.orderBy;
      this._palette = value.palette;
    }
  }

  // order_by - computed: false, optional: true, required: false
  private _orderBy?: string; 
  public get orderBy() {
    return this.getStringAttribute('order_by');
  }
  public set orderBy(value: string) {
    this._orderBy = value;
  }
  public resetOrderBy() {
    this._orderBy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orderByInput() {
    return this._orderBy;
  }

  // palette - computed: false, optional: true, required: false
  private _palette?: string; 
  public get palette() {
    return this.getStringAttribute('palette');
  }
  public set palette(value: string) {
    this._palette = value;
  }
  public resetPalette() {
    this._palette = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteInput() {
    return this._palette;
  }
}
export interface PowerpackV2WidgetHeatmapDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#q PowerpackV2#q}
  */
  readonly q?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_query PowerpackV2#apm_query}
  */
  readonly apmQuery?: PowerpackV2WidgetHeatmapDefinitionRequestApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula PowerpackV2#formula}
  */
  readonly formula?: PowerpackV2WidgetHeatmapDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * histogram_request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#histogram_request PowerpackV2#histogram_request}
  */
  readonly histogramRequest?: PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequest;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#log_query PowerpackV2#log_query}
  */
  readonly logQuery?: PowerpackV2WidgetHeatmapDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetHeatmapDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: PowerpackV2WidgetHeatmapDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rum_query PowerpackV2#rum_query}
  */
  readonly rumQuery?: PowerpackV2WidgetHeatmapDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#security_query PowerpackV2#security_query}
  */
  readonly securityQuery?: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#style PowerpackV2#style}
  */
  readonly style?: PowerpackV2WidgetHeatmapDefinitionRequestStyle;
}

export function powerpackV2WidgetHeatmapDefinitionRequestToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    apm_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    formula: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    histogram_request: powerpackV2WidgetHeatmapDefinitionRequestHistogramRequestToTerraform(struct!.histogramRequest),
    log_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
    style: powerpackV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function powerpackV2WidgetHeatmapDefinitionRequestToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequest | cdktn.IResolvable): any {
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
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestFormulaList",
    },
    histogram_request: {
      value: powerpackV2WidgetHeatmapDefinitionRequestHistogramRequestToHclTerraform(struct!.histogramRequest),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequestList",
    },
    log_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    style: {
      value: powerpackV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHeatmapDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): PowerpackV2WidgetHeatmapDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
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
    if (this._histogramRequest?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.histogramRequest = this._histogramRequest?.internalValue;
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
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHeatmapDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._q = undefined;
      this._apmQuery.internalValue = undefined;
      this._formula.internalValue = undefined;
      this._histogramRequest.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
      this._securityQuery.internalValue = undefined;
      this._style.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._q = value.q;
      this._apmQuery.internalValue = value.apmQuery;
      this._formula.internalValue = value.formula;
      this._histogramRequest.internalValue = value.histogramRequest;
      this._logQuery.internalValue = value.logQuery;
      this._processQuery.internalValue = value.processQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
      this._securityQuery.internalValue = value.securityQuery;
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
  private _apmQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): PowerpackV2WidgetHeatmapDefinitionRequestApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new PowerpackV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: PowerpackV2WidgetHeatmapDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): PowerpackV2WidgetHeatmapDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // histogram_request - computed: false, optional: true, required: false
  private _histogramRequest = new PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequestOutputReference(this, "histogram_request");
  public get histogramRequest() {
    return this._histogramRequest;
  }
  public putHistogramRequest(value: PowerpackV2WidgetHeatmapDefinitionRequestHistogramRequest) {
    this._histogramRequest.internalValue = value;
  }
  public resetHistogramRequest() {
    this._histogramRequest.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get histogramRequestInput() {
    return this._histogramRequest.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): PowerpackV2WidgetHeatmapDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): PowerpackV2WidgetHeatmapDefinitionRequestProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new PowerpackV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): PowerpackV2WidgetHeatmapDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): PowerpackV2WidgetHeatmapDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): PowerpackV2WidgetHeatmapDefinitionRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: PowerpackV2WidgetHeatmapDefinitionRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput() {
    return this._style.internalValue;
  }
}

export class PowerpackV2WidgetHeatmapDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetHeatmapDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): PowerpackV2WidgetHeatmapDefinitionRequestOutputReference {
    return new PowerpackV2WidgetHeatmapDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetHeatmapDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#from PowerpackV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#to PowerpackV2#to}
  */
  readonly to: number;
}

export function powerpackV2WidgetHeatmapDefinitionTimeFixedToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetHeatmapDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionTimeFixedToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetHeatmapDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHeatmapDefinitionTimeLiveToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetHeatmapDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionTimeLiveToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetHeatmapDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fixed PowerpackV2#fixed}
  */
  readonly fixed?: PowerpackV2WidgetHeatmapDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live PowerpackV2#live}
  */
  readonly live?: PowerpackV2WidgetHeatmapDefinitionTimeLive;
}

export function powerpackV2WidgetHeatmapDefinitionTimeToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetHeatmapDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToTerraform(struct);
}

export function powerpackV2WidgetHeatmapDefinitionTimeToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetHeatmapDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHeatmapDefinitionXaxis {
  /**
  * Number of time buckets to target, also known as the resolution of the time bins. This is only applicable for distribution of points (group distributions use the roll-up modifier).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#num_buckets PowerpackV2#num_buckets}
  */
  readonly numBuckets?: number;
}

export function powerpackV2WidgetHeatmapDefinitionXaxisToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionXaxisOutputReference | PowerpackV2WidgetHeatmapDefinitionXaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    num_buckets: cdktn.numberToTerraform(struct!.numBuckets),
  }
}


export function powerpackV2WidgetHeatmapDefinitionXaxisToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionXaxisOutputReference | PowerpackV2WidgetHeatmapDefinitionXaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    num_buckets: {
      value: cdktn.numberToHclTerraform(struct!.numBuckets),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHeatmapDefinitionXaxisOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetHeatmapDefinitionXaxis | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._numBuckets !== undefined) {
      hasAnyValues = true;
      internalValueResult.numBuckets = this._numBuckets;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHeatmapDefinitionXaxis | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._numBuckets = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._numBuckets = value.numBuckets;
    }
  }

  // num_buckets - computed: false, optional: true, required: false
  private _numBuckets?: number; 
  public get numBuckets() {
    return this.getNumberAttribute('num_buckets');
  }
  public set numBuckets(value: number) {
    this._numBuckets = value;
  }
  public resetNumBuckets() {
    this._numBuckets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get numBucketsInput() {
    return this._numBuckets;
  }
}
export interface PowerpackV2WidgetHeatmapDefinitionYaxis {
  /**
  * Set to `true` to include zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#include_zero PowerpackV2#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * The label of the axis to display on the graph. Only usable on Scatterplot Widgets.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label?: string;
  /**
  * Specifies the maximum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#max PowerpackV2#max}
  */
  readonly max?: string;
  /**
  * Specifies the minimum numeric value to show on the axis. Defaults to `auto`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#min PowerpackV2#min}
  */
  readonly min?: string;
  /**
  * Specifies the scale type. Possible values are `linear`, `log`, `sqrt`, and `pow##` (for example `pow2` or `pow0.5`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#scale PowerpackV2#scale}
  */
  readonly scale?: string;
}

export function powerpackV2WidgetHeatmapDefinitionYaxisToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionYaxisOutputReference | PowerpackV2WidgetHeatmapDefinitionYaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    include_zero: cdktn.booleanToTerraform(struct!.includeZero),
    label: cdktn.stringToTerraform(struct!.label),
    max: cdktn.stringToTerraform(struct!.max),
    min: cdktn.stringToTerraform(struct!.min),
    scale: cdktn.stringToTerraform(struct!.scale),
  }
}


export function powerpackV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionYaxisOutputReference | PowerpackV2WidgetHeatmapDefinitionYaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    include_zero: {
      value: cdktn.booleanToHclTerraform(struct!.includeZero),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    label: {
      value: cdktn.stringToHclTerraform(struct!.label),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    max: {
      value: cdktn.stringToHclTerraform(struct!.max),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    min: {
      value: cdktn.stringToHclTerraform(struct!.min),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scale: {
      value: cdktn.stringToHclTerraform(struct!.scale),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHeatmapDefinitionYaxisOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetHeatmapDefinitionYaxis | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._includeZero !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeZero = this._includeZero;
    }
    if (this._label !== undefined) {
      hasAnyValues = true;
      internalValueResult.label = this._label;
    }
    if (this._max !== undefined) {
      hasAnyValues = true;
      internalValueResult.max = this._max;
    }
    if (this._min !== undefined) {
      hasAnyValues = true;
      internalValueResult.min = this._min;
    }
    if (this._scale !== undefined) {
      hasAnyValues = true;
      internalValueResult.scale = this._scale;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHeatmapDefinitionYaxis | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._includeZero = undefined;
      this._label = undefined;
      this._max = undefined;
      this._min = undefined;
      this._scale = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._includeZero = value.includeZero;
      this._label = value.label;
      this._max = value.max;
      this._min = value.min;
      this._scale = value.scale;
    }
  }

  // include_zero - computed: false, optional: true, required: false
  private _includeZero?: boolean | cdktn.IResolvable; 
  public get includeZero() {
    return this.getBooleanAttribute('include_zero');
  }
  public set includeZero(value: boolean | cdktn.IResolvable) {
    this._includeZero = value;
  }
  public resetIncludeZero() {
    this._includeZero = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeZeroInput() {
    return this._includeZero;
  }

  // label - computed: false, optional: true, required: false
  private _label?: string; 
  public get label() {
    return this.getStringAttribute('label');
  }
  public set label(value: string) {
    this._label = value;
  }
  public resetLabel() {
    this._label = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get labelInput() {
    return this._label;
  }

  // max - computed: false, optional: true, required: false
  private _max?: string; 
  public get max() {
    return this.getStringAttribute('max');
  }
  public set max(value: string) {
    this._max = value;
  }
  public resetMax() {
    this._max = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxInput() {
    return this._max;
  }

  // min - computed: false, optional: true, required: false
  private _min?: string; 
  public get min() {
    return this.getStringAttribute('min');
  }
  public set min(value: string) {
    this._min = value;
  }
  public resetMin() {
    this._min = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minInput() {
    return this._min;
  }

  // scale - computed: false, optional: true, required: false
  private _scale?: string; 
  public get scale() {
    return this.getStringAttribute('scale');
  }
  public set scale(value: string) {
    this._scale = value;
  }
  public resetScale() {
    this._scale = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scaleInput() {
    return this._scale;
  }
}
export interface PowerpackV2WidgetHeatmapDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#description PowerpackV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_incomplete_cost_data PowerpackV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The size of the legend displayed in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#legend_size PowerpackV2#legend_size}
  */
  readonly legendSize?: string;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live_span PowerpackV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Whether or not to show the legend on this widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#show_legend PowerpackV2#show_legend}
  */
  readonly showLegend?: boolean | cdktn.IResolvable;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title PowerpackV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_align PowerpackV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_size PowerpackV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_link PowerpackV2#custom_link}
  */
  readonly customLink?: PowerpackV2WidgetHeatmapDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * event block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event PowerpackV2#event}
  */
  readonly event?: PowerpackV2WidgetHeatmapDefinitionEvent[] | cdktn.IResolvable;
  /**
  * marker block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#marker PowerpackV2#marker}
  */
  readonly marker?: PowerpackV2WidgetHeatmapDefinitionMarker[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request PowerpackV2#request}
  */
  readonly request?: PowerpackV2WidgetHeatmapDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time PowerpackV2#time}
  */
  readonly time?: PowerpackV2WidgetHeatmapDefinitionTime;
  /**
  * xaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#xaxis PowerpackV2#xaxis}
  */
  readonly xaxis?: PowerpackV2WidgetHeatmapDefinitionXaxis;
  /**
  * yaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#yaxis PowerpackV2#yaxis}
  */
  readonly yaxis?: PowerpackV2WidgetHeatmapDefinitionYaxis;
}

export function powerpackV2WidgetHeatmapDefinitionToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionOutputReference | PowerpackV2WidgetHeatmapDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    legend_size: cdktn.stringToTerraform(struct!.legendSize),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    show_legend: cdktn.booleanToTerraform(struct!.showLegend),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(powerpackV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    event: cdktn.listMapper(powerpackV2WidgetHeatmapDefinitionEventToTerraform, true)(struct!.event),
    marker: cdktn.listMapper(powerpackV2WidgetHeatmapDefinitionMarkerToTerraform, true)(struct!.marker),
    request: cdktn.listMapper(powerpackV2WidgetHeatmapDefinitionRequestToTerraform, true)(struct!.request),
    time: powerpackV2WidgetNoteDefinitionTimeToTerraform(struct!.time),
    xaxis: powerpackV2WidgetHeatmapDefinitionXaxisToTerraform(struct!.xaxis),
    yaxis: powerpackV2WidgetHeatmapDefinitionYaxisToTerraform(struct!.yaxis),
  }
}


export function powerpackV2WidgetHeatmapDefinitionToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionOutputReference | PowerpackV2WidgetHeatmapDefinition): any {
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
    legend_size: {
      value: cdktn.stringToHclTerraform(struct!.legendSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    show_legend: {
      value: cdktn.booleanToHclTerraform(struct!.showLegend),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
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
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionCustomLinkList",
    },
    event: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHeatmapDefinitionEventToHclTerraform, true)(struct!.event),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionEventList",
    },
    marker: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHeatmapDefinitionMarkerToHclTerraform, true)(struct!.marker),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionMarkerList",
    },
    request: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHeatmapDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionRequestList",
    },
    time: {
      value: powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetNoteDefinitionTimeList",
    },
    xaxis: {
      value: powerpackV2WidgetHeatmapDefinitionXaxisToHclTerraform(struct!.xaxis),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionXaxisList",
    },
    yaxis: {
      value: powerpackV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct!.yaxis),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionYaxisList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHeatmapDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetHeatmapDefinition | undefined {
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
    if (this._legendSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.legendSize = this._legendSize;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._showLegend !== undefined) {
      hasAnyValues = true;
      internalValueResult.showLegend = this._showLegend;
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
    if (this._event?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.event = this._event?.internalValue;
    }
    if (this._marker?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.marker = this._marker?.internalValue;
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

  public set internalValue(value: PowerpackV2WidgetHeatmapDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._legendSize = undefined;
      this._liveSpan = undefined;
      this._showLegend = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._event.internalValue = undefined;
      this._marker.internalValue = undefined;
      this._request.internalValue = undefined;
      this._time.internalValue = undefined;
      this._xaxis.internalValue = undefined;
      this._yaxis.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._legendSize = value.legendSize;
      this._liveSpan = value.liveSpan;
      this._showLegend = value.showLegend;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._event.internalValue = value.event;
      this._marker.internalValue = value.marker;
      this._request.internalValue = value.request;
      this._time.internalValue = value.time;
      this._xaxis.internalValue = value.xaxis;
      this._yaxis.internalValue = value.yaxis;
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

  // legend_size - computed: false, optional: true, required: false
  private _legendSize?: string; 
  public get legendSize() {
    return this.getStringAttribute('legend_size');
  }
  public set legendSize(value: string) {
    this._legendSize = value;
  }
  public resetLegendSize() {
    this._legendSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get legendSizeInput() {
    return this._legendSize;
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

  // show_legend - computed: false, optional: true, required: false
  private _showLegend?: boolean | cdktn.IResolvable; 
  public get showLegend() {
    return this.getBooleanAttribute('show_legend');
  }
  public set showLegend(value: boolean | cdktn.IResolvable) {
    this._showLegend = value;
  }
  public resetShowLegend() {
    this._showLegend = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get showLegendInput() {
    return this._showLegend;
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
  private _customLink = new PowerpackV2WidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: PowerpackV2WidgetHeatmapDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): PowerpackV2WidgetHeatmapDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // event - computed: false, optional: true, required: false
  private _event = new PowerpackV2WidgetHeatmapDefinitionEventList(this, "event", false);
  public get event() {
    return this._event;
  }
  public putEvent(value: PowerpackV2WidgetHeatmapDefinitionEvent[] | cdktn.IResolvable) {
    this._event.internalValue = value;
  }
  public resetEvent() {
    this._event.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventInput() {
    return this._event.internalValue;
  }

  // marker - computed: false, optional: true, required: false
  private _marker = new PowerpackV2WidgetHeatmapDefinitionMarkerList(this, "marker", false);
  public get marker() {
    return this._marker;
  }
  public putMarker(value: PowerpackV2WidgetHeatmapDefinitionMarker[] | cdktn.IResolvable) {
    this._marker.internalValue = value;
  }
  public resetMarker() {
    this._marker.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get markerInput() {
    return this._marker.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new PowerpackV2WidgetHeatmapDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: PowerpackV2WidgetHeatmapDefinitionRequest[] | cdktn.IResolvable) {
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
  private _time = new PowerpackV2WidgetNoteDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: PowerpackV2WidgetHeatmapDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): PowerpackV2WidgetHeatmapDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // xaxis - computed: false, optional: true, required: false
  private _xaxis = new PowerpackV2WidgetHeatmapDefinitionXaxisOutputReference(this, "xaxis");
  public get xaxis() {
    return this._xaxis;
  }
  public putXaxis(value: PowerpackV2WidgetHeatmapDefinitionXaxis) {
    this._xaxis.internalValue = value;
  }
  public resetXaxis() {
    this._xaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get xaxisInput() {
    return this._xaxis.internalValue;
  }

  // yaxis - computed: false, optional: true, required: false
  private _yaxis = new PowerpackV2WidgetHeatmapDefinitionYaxisOutputReference(this, "yaxis");
  public get yaxis() {
    return this._yaxis;
  }
  public putYaxis(value: PowerpackV2WidgetHeatmapDefinitionYaxis) {
    this._yaxis.internalValue = value;
  }
  public resetYaxis() {
    this._yaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get yaxisInput() {
    return this._yaxis.internalValue;
  }
}
export interface PowerpackV2WidgetHostmapDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_hidden PowerpackV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#link PowerpackV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#override_label PowerpackV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function powerpackV2WidgetHostmapDefinitionCustomLinkToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionCustomLink | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionCustomLinkToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionCustomLink | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#comparator PowerpackV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_bg_color PowerpackV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_fg_color PowerpackV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_value PowerpackV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#image_url PowerpackV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timeframe PowerpackV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildConditionalFormatsToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildConditionalFormatsToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#per_unit_name PowerpackV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonicalToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustomToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustomToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#canonical PowerpackV2#canonical}
  */
  readonly canonical?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom PowerpackV2#custom}
  */
  readonly custom?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitCustom;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScaleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScaleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_scale PowerpackV2#unit_scale}
  */
  readonly unitScale?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatUnitScale;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormatToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormula {
  /**
  * Expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alias PowerpackV2#alias}
  */
  readonly alias?: string;
  /**
  * Visual dimension driven by the formula. Valid values are `node`, `fill`, `size`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#dimension PowerpackV2#dimension}
  */
  readonly dimension: string;
  /**
  * String expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula_expression PowerpackV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#number_format PowerpackV2#number_format}
  */
  readonly numberFormat?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaNumberFormat;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormulaToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_upstream PowerpackV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_mode PowerpackV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#peer_tags PowerpackV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query_filter PowerpackV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_hash PowerpackV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#span_kind PowerpackV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryComputeToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryComputeToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fields PowerpackV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsSort;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFieldsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#storage PowerpackV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by_fields PowerpackV2#group_by_fields}
  */
  readonly groupByFields?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#semantic_mode PowerpackV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_normalized_cpu PowerpackV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#tag_filters PowerpackV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#text_filter PowerpackV2#text_filter}
  */
  readonly textFilter?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rollup PowerpackV2#rollup}
  */
  readonly rollup?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryComputeToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryComputeToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#source PowerpackV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_entity PowerpackV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_condition PowerpackV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cohort_criteria PowerpackV2#cohort_criteria}
  */
  readonly cohortCriteria: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_criteria PowerpackV2#return_criteria}
  */
  readonly returnCriteria?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchReturnCriteria;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearchToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#additional_query_filters PowerpackV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_mode PowerpackV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#measure PowerpackV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_id PowerpackV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query_type PowerpackV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operator PowerpackV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#graph_filter PowerpackV2#graph_filter}
  */
  readonly graphFilter?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary PowerpackV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#secondary PowerpackV2#secondary}
  */
  readonly secondary?: string[];
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#expression PowerpackV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_objects PowerpackV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#step_aliases PowerpackV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#join_keys PowerpackV2#join_keys}
  */
  readonly joinKeys?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchJoinKeys;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_dependency_stats_query PowerpackV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cloud_cost_query PowerpackV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#product_analytics_extended_query PowerpackV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_query PowerpackV2#retention_query}
  */
  readonly retentionQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query PowerpackV2#slo_query}
  */
  readonly sloQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user_journey_query PowerpackV2#user_journey_query}
  */
  readonly userJourneyQuery?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryUserJourneyQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQueryToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment {
  /**
  * Response format for the scalar formula request. Valid values are `scalar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#response_format PowerpackV2#response_format}
  */
  readonly responseFormat: string;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula PowerpackV2#formula}
  */
  readonly formula: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentFormula[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichmentQuery[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestEnrichmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildEnrichmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestEnrichmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy {
  /**
  * Column name from the entity table, such as `cloud_provider`, `tags`, or `labels`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#column PowerpackV2#column}
  */
  readonly column: string;
  /**
  * Key within the column for nested attribute types, such as `service` within `tags`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#key PowerpackV2#key}
  */
  readonly key?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChildStyle {
  /**
  * Maximum value for the fill color scale. Omit to use automatic scaling.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fill_max PowerpackV2#fill_max}
  */
  readonly fillMax?: number;
  /**
  * Minimum value for the fill color scale. Omit to use automatic scaling.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fill_min PowerpackV2#fill_min}
  */
  readonly fillMin?: number;
  /**
  * Color palette name or alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette?: string;
  /**
  * Whether to invert the color palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette_flip PowerpackV2#palette_flip}
  */
  readonly paletteFlip?: boolean | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildStyleToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildStyle): any {
  return powerpackV2WidgetHostmapDefinitionRequestStyleToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestChildStyleToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChildStyle): any {
  return powerpackV2WidgetHostmapDefinitionRequestStyleToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestChild {
  /**
  * Filter string for the entity set in tag format, such as `env:prod`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter PowerpackV2#filter}
  */
  readonly filter?: string;
  /**
  * Whether to hide entities that have no group assignment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#no_group_hosts PowerpackV2#no_group_hosts}
  */
  readonly noGroupHosts?: boolean | cdktn.IResolvable;
  /**
  * Whether to hide entities that have no enrichment data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#no_metric_hosts PowerpackV2#no_metric_hosts}
  */
  readonly noMetricHosts?: boolean | cdktn.IResolvable;
  /**
  * Infrastructure entity type to visualize. Valid values are `host`, `container`, `pod`, `cluster`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_type PowerpackV2#node_type}
  */
  readonly nodeType: string;
  /**
  * Identifies an infrastructure-backed host map request. Valid values are `infrastructure_hostmap`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request_type PowerpackV2#request_type}
  */
  readonly requestType: string;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#conditional_formats PowerpackV2#conditional_formats}
  */
  readonly conditionalFormats?: PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats[] | cdktn.IResolvable;
  /**
  * enrichment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#enrichment PowerpackV2#enrichment}
  */
  readonly enrichment: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy[] | cdktn.IResolvable;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#style PowerpackV2#style}
  */
  readonly style?: PowerpackV2WidgetHostmapDefinitionRequestChildStyle;
}

export function powerpackV2WidgetHostmapDefinitionRequestChildToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChild): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    filter: cdktn.stringToTerraform(struct!.filter),
    no_group_hosts: cdktn.booleanToTerraform(struct!.noGroupHosts),
    no_metric_hosts: cdktn.booleanToTerraform(struct!.noMetricHosts),
    node_type: cdktn.stringToTerraform(struct!.nodeType),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    conditional_formats: cdktn.listMapper(powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform, true)(struct!.conditionalFormats),
    enrichment: cdktn.listMapper(powerpackV2WidgetHostmapDefinitionRequestEnrichmentToTerraform, true)(struct!.enrichment),
    group_by: cdktn.listMapper(powerpackV2WidgetHostmapDefinitionRequestGroupByToTerraform, true)(struct!.groupBy),
    style: powerpackV2WidgetHostmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function powerpackV2WidgetHostmapDefinitionRequestChildToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestChildOutputReference | PowerpackV2WidgetHostmapDefinitionRequestChild): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    filter: {
      value: cdktn.stringToHclTerraform(struct!.filter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    no_group_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noGroupHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    no_metric_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noMetricHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    node_type: {
      value: cdktn.stringToHclTerraform(struct!.nodeType),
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
    conditional_formats: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform, true)(struct!.conditionalFormats),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsList",
    },
    enrichment: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHostmapDefinitionRequestEnrichmentToHclTerraform, true)(struct!.enrichment),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHostmapDefinitionRequestEnrichmentList",
    },
    group_by: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHostmapDefinitionRequestGroupByToHclTerraform, true)(struct!.groupBy),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHostmapDefinitionRequestGroupByList",
    },
    style: {
      value: powerpackV2WidgetHostmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHostmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHostmapDefinitionRequestChildOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetHostmapDefinitionRequestChild | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._filter !== undefined) {
      hasAnyValues = true;
      internalValueResult.filter = this._filter;
    }
    if (this._noGroupHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noGroupHosts = this._noGroupHosts;
    }
    if (this._noMetricHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noMetricHosts = this._noMetricHosts;
    }
    if (this._nodeType !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeType = this._nodeType;
    }
    if (this._requestType !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestType = this._requestType;
    }
    if (this._conditionalFormats?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.conditionalFormats = this._conditionalFormats?.internalValue;
    }
    if (this._enrichment?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.enrichment = this._enrichment?.internalValue;
    }
    if (this._groupBy?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy?.internalValue;
    }
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHostmapDefinitionRequestChild | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._filter = undefined;
      this._noGroupHosts = undefined;
      this._noMetricHosts = undefined;
      this._nodeType = undefined;
      this._requestType = undefined;
      this._conditionalFormats.internalValue = undefined;
      this._enrichment.internalValue = undefined;
      this._groupBy.internalValue = undefined;
      this._style.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._filter = value.filter;
      this._noGroupHosts = value.noGroupHosts;
      this._noMetricHosts = value.noMetricHosts;
      this._nodeType = value.nodeType;
      this._requestType = value.requestType;
      this._conditionalFormats.internalValue = value.conditionalFormats;
      this._enrichment.internalValue = value.enrichment;
      this._groupBy.internalValue = value.groupBy;
      this._style.internalValue = value.style;
    }
  }

  // filter - computed: false, optional: true, required: false
  private _filter?: string; 
  public get filter() {
    return this.getStringAttribute('filter');
  }
  public set filter(value: string) {
    this._filter = value;
  }
  public resetFilter() {
    this._filter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput() {
    return this._filter;
  }

  // no_group_hosts - computed: false, optional: true, required: false
  private _noGroupHosts?: boolean | cdktn.IResolvable; 
  public get noGroupHosts() {
    return this.getBooleanAttribute('no_group_hosts');
  }
  public set noGroupHosts(value: boolean | cdktn.IResolvable) {
    this._noGroupHosts = value;
  }
  public resetNoGroupHosts() {
    this._noGroupHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noGroupHostsInput() {
    return this._noGroupHosts;
  }

  // no_metric_hosts - computed: false, optional: true, required: false
  private _noMetricHosts?: boolean | cdktn.IResolvable; 
  public get noMetricHosts() {
    return this.getBooleanAttribute('no_metric_hosts');
  }
  public set noMetricHosts(value: boolean | cdktn.IResolvable) {
    this._noMetricHosts = value;
  }
  public resetNoMetricHosts() {
    this._noMetricHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noMetricHostsInput() {
    return this._noMetricHosts;
  }

  // node_type - computed: false, optional: false, required: true
  private _nodeType?: string; 
  public get nodeType() {
    return this.getStringAttribute('node_type');
  }
  public set nodeType(value: string) {
    this._nodeType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeTypeInput() {
    return this._nodeType;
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

  // conditional_formats - computed: false, optional: true, required: false
  private _conditionalFormats = new PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsList(this, "conditional_formats", false);
  public get conditionalFormats() {
    return this._conditionalFormats;
  }
  public putConditionalFormats(value: PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats[] | cdktn.IResolvable) {
    this._conditionalFormats.internalValue = value;
  }
  public resetConditionalFormats() {
    this._conditionalFormats.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conditionalFormatsInput(): PowerpackV2WidgetHostmapDefinitionRequestChildConditionalFormats[] | cdktn.IResolvable | undefined {
    return this._conditionalFormats.internalValue;
  }

  // enrichment - computed: false, optional: false, required: true
  private _enrichment = new PowerpackV2WidgetHostmapDefinitionRequestEnrichmentList(this, "enrichment", false);
  public get enrichment() {
    return this._enrichment;
  }
  public putEnrichment(value: PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment[] | cdktn.IResolvable) {
    this._enrichment.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enrichmentInput(): PowerpackV2WidgetHostmapDefinitionRequestChildEnrichment[] | cdktn.IResolvable | undefined {
    return this._enrichment.internalValue;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy = new PowerpackV2WidgetHostmapDefinitionRequestGroupByList(this, "group_by", false);
  public get groupBy() {
    return this._groupBy;
  }
  public putGroupBy(value: PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy[] | cdktn.IResolvable) {
    this._groupBy.internalValue = value;
  }
  public resetGroupBy() {
    this._groupBy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput(): PowerpackV2WidgetHostmapDefinitionRequestChildGroupBy[] | cdktn.IResolvable | undefined {
    return this._groupBy.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new PowerpackV2WidgetHostmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: PowerpackV2WidgetHostmapDefinitionRequestChildStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput(): PowerpackV2WidgetHostmapDefinitionRequestChildStyle | undefined {
    return this._style.internalValue;
  }
}
export interface PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#comparator PowerpackV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_bg_color PowerpackV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_fg_color PowerpackV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_value PowerpackV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#image_url PowerpackV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timeframe PowerpackV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    comparator: cdktn.stringToTerraform(struct!.comparator),
    custom_bg_color: cdktn.stringToTerraform(struct!.customBgColor),
    custom_fg_color: cdktn.stringToTerraform(struct!.customFgColor),
    hide_value: cdktn.booleanToTerraform(struct!.hideValue),
    image_url: cdktn.stringToTerraform(struct!.imageUrl),
    metric: cdktn.stringToTerraform(struct!.metric),
    palette: cdktn.stringToTerraform(struct!.palette),
    timeframe: cdktn.stringToTerraform(struct!.timeframe),
    value: cdktn.numberToTerraform(struct!.value),
  }
}


export function powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    comparator: {
      value: cdktn.stringToHclTerraform(struct!.comparator),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_bg_color: {
      value: cdktn.stringToHclTerraform(struct!.customBgColor),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_fg_color: {
      value: cdktn.stringToHclTerraform(struct!.customFgColor),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hide_value: {
      value: cdktn.booleanToHclTerraform(struct!.hideValue),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    image_url: {
      value: cdktn.stringToHclTerraform(struct!.imageUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    metric: {
      value: cdktn.stringToHclTerraform(struct!.metric),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    palette: {
      value: cdktn.stringToHclTerraform(struct!.palette),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    timeframe: {
      value: cdktn.stringToHclTerraform(struct!.timeframe),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.numberToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._comparator !== undefined) {
      hasAnyValues = true;
      internalValueResult.comparator = this._comparator;
    }
    if (this._customBgColor !== undefined) {
      hasAnyValues = true;
      internalValueResult.customBgColor = this._customBgColor;
    }
    if (this._customFgColor !== undefined) {
      hasAnyValues = true;
      internalValueResult.customFgColor = this._customFgColor;
    }
    if (this._hideValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideValue = this._hideValue;
    }
    if (this._imageUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageUrl = this._imageUrl;
    }
    if (this._metric !== undefined) {
      hasAnyValues = true;
      internalValueResult.metric = this._metric;
    }
    if (this._palette !== undefined) {
      hasAnyValues = true;
      internalValueResult.palette = this._palette;
    }
    if (this._timeframe !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeframe = this._timeframe;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._comparator = undefined;
      this._customBgColor = undefined;
      this._customFgColor = undefined;
      this._hideValue = undefined;
      this._imageUrl = undefined;
      this._metric = undefined;
      this._palette = undefined;
      this._timeframe = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._comparator = value.comparator;
      this._customBgColor = value.customBgColor;
      this._customFgColor = value.customFgColor;
      this._hideValue = value.hideValue;
      this._imageUrl = value.imageUrl;
      this._metric = value.metric;
      this._palette = value.palette;
      this._timeframe = value.timeframe;
      this._value = value.value;
    }
  }

  // comparator - computed: false, optional: false, required: true
  private _comparator?: string; 
  public get comparator() {
    return this.getStringAttribute('comparator');
  }
  public set comparator(value: string) {
    this._comparator = value;
  }
  // Temporarily expose input value. Use with caution.
  public get comparatorInput() {
    return this._comparator;
  }

  // custom_bg_color - computed: false, optional: true, required: false
  private _customBgColor?: string; 
  public get customBgColor() {
    return this.getStringAttribute('custom_bg_color');
  }
  public set customBgColor(value: string) {
    this._customBgColor = value;
  }
  public resetCustomBgColor() {
    this._customBgColor = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customBgColorInput() {
    return this._customBgColor;
  }

  // custom_fg_color - computed: false, optional: true, required: false
  private _customFgColor?: string; 
  public get customFgColor() {
    return this.getStringAttribute('custom_fg_color');
  }
  public set customFgColor(value: string) {
    this._customFgColor = value;
  }
  public resetCustomFgColor() {
    this._customFgColor = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customFgColorInput() {
    return this._customFgColor;
  }

  // hide_value - computed: false, optional: true, required: false
  private _hideValue?: boolean | cdktn.IResolvable; 
  public get hideValue() {
    return this.getBooleanAttribute('hide_value');
  }
  public set hideValue(value: boolean | cdktn.IResolvable) {
    this._hideValue = value;
  }
  public resetHideValue() {
    this._hideValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hideValueInput() {
    return this._hideValue;
  }

  // image_url - computed: false, optional: true, required: false
  private _imageUrl?: string; 
  public get imageUrl() {
    return this.getStringAttribute('image_url');
  }
  public set imageUrl(value: string) {
    this._imageUrl = value;
  }
  public resetImageUrl() {
    this._imageUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageUrlInput() {
    return this._imageUrl;
  }

  // metric - computed: false, optional: true, required: false
  private _metric?: string; 
  public get metric() {
    return this.getStringAttribute('metric');
  }
  public set metric(value: string) {
    this._metric = value;
  }
  public resetMetric() {
    this._metric = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricInput() {
    return this._metric;
  }

  // palette - computed: false, optional: false, required: true
  private _palette?: string; 
  public get palette() {
    return this.getStringAttribute('palette');
  }
  public set palette(value: string) {
    this._palette = value;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteInput() {
    return this._palette;
  }

  // timeframe - computed: false, optional: true, required: false
  private _timeframe?: string; 
  public get timeframe() {
    return this.getStringAttribute('timeframe');
  }
  public set timeframe(value: string) {
    this._timeframe = value;
  }
  public resetTimeframe() {
    this._timeframe = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeframeInput() {
    return this._timeframe;
  }

  // value - computed: false, optional: false, required: true
  private _value?: number; 
  public get value() {
    return this.getNumberAttribute('value');
  }
  public set value(value: number) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetHostmapDefinitionRequestConditionalFormats[] | cdktn.IResolvable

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
  public get(index: number): PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsOutputReference {
    return new PowerpackV2WidgetHostmapDefinitionRequestConditionalFormatsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#per_unit_name PowerpackV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonicalToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustomToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustomToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#canonical PowerpackV2#canonical}
  */
  readonly canonical?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom PowerpackV2#custom}
  */
  readonly custom?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitCustom;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScaleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScaleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_scale PowerpackV2#unit_scale}
  */
  readonly unitScale?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatUnitScale;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormatToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula {
  /**
  * Expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alias PowerpackV2#alias}
  */
  readonly alias?: string;
  /**
  * Visual dimension driven by the formula. Valid values are `node`, `fill`, `size`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#dimension PowerpackV2#dimension}
  */
  readonly dimension: string;
  /**
  * String expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula_expression PowerpackV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#number_format PowerpackV2#number_format}
  */
  readonly numberFormat?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    dimension: cdktn.stringToTerraform(struct!.dimension),
    formula_expression: cdktn.stringToTerraform(struct!.formulaExpression),
    number_format: powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct!.numberFormat),
  }
}


export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alias: {
      value: cdktn.stringToHclTerraform(struct!.alias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dimension: {
      value: cdktn.stringToHclTerraform(struct!.dimension),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    formula_expression: {
      value: cdktn.stringToHclTerraform(struct!.formulaExpression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    number_format: {
      value: powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct!.numberFormat),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alias !== undefined) {
      hasAnyValues = true;
      internalValueResult.alias = this._alias;
    }
    if (this._dimension !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimension = this._dimension;
    }
    if (this._formulaExpression !== undefined) {
      hasAnyValues = true;
      internalValueResult.formulaExpression = this._formulaExpression;
    }
    if (this._numberFormat?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.numberFormat = this._numberFormat?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alias = undefined;
      this._dimension = undefined;
      this._formulaExpression = undefined;
      this._numberFormat.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alias = value.alias;
      this._dimension = value.dimension;
      this._formulaExpression = value.formulaExpression;
      this._numberFormat.internalValue = value.numberFormat;
    }
  }

  // alias - computed: false, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this.getStringAttribute('alias');
  }
  public set alias(value: string) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // dimension - computed: false, optional: false, required: true
  private _dimension?: string; 
  public get dimension() {
    return this.getStringAttribute('dimension');
  }
  public set dimension(value: string) {
    this._dimension = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionInput() {
    return this._dimension;
  }

  // formula_expression - computed: false, optional: false, required: true
  private _formulaExpression?: string; 
  public get formulaExpression() {
    return this.getStringAttribute('formula_expression');
  }
  public set formulaExpression(value: string) {
    this._formulaExpression = value;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaExpressionInput() {
    return this._formulaExpression;
  }

  // number_format - computed: false, optional: true, required: false
  private _numberFormat = new PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference(this, "number_format");
  public get numberFormat() {
    return this._numberFormat;
  }
  public putNumberFormat(value: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat) {
    this._numberFormat.internalValue = value;
  }
  public resetNumberFormat() {
    this._numberFormat.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get numberFormatInput(): PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaNumberFormat | undefined {
    return this._numberFormat.internalValue;
  }
}

export class PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula[] | cdktn.IResolvable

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
  public get(index: number): PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaOutputReference {
    return new PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_upstream PowerpackV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_mode PowerpackV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#peer_tags PowerpackV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query_filter PowerpackV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_hash PowerpackV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#span_kind PowerpackV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryComputeToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryComputeToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fields PowerpackV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsSort;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFieldsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#storage PowerpackV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by_fields PowerpackV2#group_by_fields}
  */
  readonly groupByFields?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#semantic_mode PowerpackV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_normalized_cpu PowerpackV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#tag_filters PowerpackV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#text_filter PowerpackV2#text_filter}
  */
  readonly textFilter?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rollup PowerpackV2#rollup}
  */
  readonly rollup?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryComputeToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryComputeToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#source PowerpackV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_entity PowerpackV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_condition PowerpackV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cohort_criteria PowerpackV2#cohort_criteria}
  */
  readonly cohortCriteria: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_criteria PowerpackV2#return_criteria}
  */
  readonly returnCriteria?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchReturnCriteria;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearchToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#additional_query_filters PowerpackV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_mode PowerpackV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#measure PowerpackV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_id PowerpackV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query_type PowerpackV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operator PowerpackV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#graph_filter PowerpackV2#graph_filter}
  */
  readonly graphFilter?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary PowerpackV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#secondary PowerpackV2#secondary}
  */
  readonly secondary?: string[];
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#expression PowerpackV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_objects PowerpackV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#step_aliases PowerpackV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#join_keys PowerpackV2#join_keys}
  */
  readonly joinKeys?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchJoinKeys;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuerySearch;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_dependency_stats_query PowerpackV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cloud_cost_query PowerpackV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#product_analytics_extended_query PowerpackV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_query PowerpackV2#retention_query}
  */
  readonly retentionQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query PowerpackV2#slo_query}
  */
  readonly sloQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user_journey_query PowerpackV2#user_journey_query}
  */
  readonly userJourneyQuery?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryUserJourneyQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentQueryToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestEnrichment {
  /**
  * Response format for the scalar formula request. Valid values are `scalar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#response_format PowerpackV2#response_format}
  */
  readonly responseFormat: string;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula PowerpackV2#formula}
  */
  readonly formula: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    response_format: cdktn.stringToTerraform(struct!.responseFormat),
    formula: cdktn.listMapper(powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToTerraform, true)(struct!.formula),
    query: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
  }
}


export function powerpackV2WidgetHostmapDefinitionRequestEnrichmentToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestEnrichment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    response_format: {
      value: cdktn.stringToHclTerraform(struct!.responseFormat),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    formula: {
      value: cdktn.listMapperHcl(powerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaList",
    },
    query: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetHostmapDefinitionRequestEnrichmentOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): PowerpackV2WidgetHostmapDefinitionRequestEnrichment | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._responseFormat !== undefined) {
      hasAnyValues = true;
      internalValueResult.responseFormat = this._responseFormat;
    }
    if (this._formula?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetHostmapDefinitionRequestEnrichment | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._responseFormat = undefined;
      this._formula.internalValue = undefined;
      this._query.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._responseFormat = value.responseFormat;
      this._formula.internalValue = value.formula;
      this._query.internalValue = value.query;
    }
  }

  // response_format - computed: false, optional: false, required: true
  private _responseFormat?: string; 
  public get responseFormat() {
    return this.getStringAttribute('response_format');
  }
  public set responseFormat(value: string) {
    this._responseFormat = value;
  }
  // Temporarily expose input value. Use with caution.
  public get responseFormatInput() {
    return this._responseFormat;
  }

  // formula - computed: false, optional: false, required: true
  private _formula = new PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput() {
    return this._formula.internalValue;
  }

  // query - computed: false, optional: false, required: true
  private _query = new PowerpackV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): PowerpackV2WidgetHostmapDefinitionRequestEnrichmentQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }
}

export class PowerpackV2WidgetHostmapDefinitionRequestEnrichmentList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetHostmapDefinitionRequestEnrichment[] | cdktn.IResolvable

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
  public get(index: number): PowerpackV2WidgetHostmapDefinitionRequestEnrichmentOutputReference {
    return new PowerpackV2WidgetHostmapDefinitionRequestEnrichmentOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBySortQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillApmQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetHostmapDefinitionRequestFillApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillApmQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillApmQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#trend_type PowerpackV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#y_scale PowerpackV2#y_scale}
  */
  readonly yScale?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptionsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptions): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptionsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptions): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#comparator PowerpackV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_bg_color PowerpackV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_fg_color PowerpackV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_value PowerpackV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#image_url PowerpackV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timeframe PowerpackV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormatsToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormatsToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#count PowerpackV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaLimitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaLimit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaLimitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaLimit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#per_unit_name PowerpackV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonicalToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustomToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustomToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#canonical PowerpackV2#canonical}
  */
  readonly canonical?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom PowerpackV2#custom}
  */
  readonly custom?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitCustom;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScaleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScaleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_scale PowerpackV2#unit_scale}
  */
  readonly unitScale?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatUnitScale;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormatToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette_index PowerpackV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaStyleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaStyle): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaStyleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillFormulaStyle): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alias PowerpackV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cell_display_mode PowerpackV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula_expression PowerpackV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cell_display_mode_options PowerpackV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#conditional_formats PowerpackV2#conditional_formats}
  */
  readonly conditionalFormats?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#number_format PowerpackV2#number_format}
  */
  readonly numberFormat?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#style PowerpackV2#style}
  */
  readonly style?: PowerpackV2WidgetHostmapDefinitionRequestFillFormulaStyle;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillFormulaToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBySortQuery;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillLogQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillLogQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_by PowerpackV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_by PowerpackV2#search_by}
  */
  readonly searchBy?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillProcessQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillProcessQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_upstream PowerpackV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_mode PowerpackV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#peer_tags PowerpackV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query_filter PowerpackV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_hash PowerpackV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#span_kind PowerpackV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryCloudCostQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryCloudCostQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryComputeToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryComputeToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort;
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByToTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
