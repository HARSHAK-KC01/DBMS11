package com.socilytix.api.dto.analytics;

public record OverviewResponse(
    long totalFollowers,
    double engagementRate,
    long impressions,
    long reach
) {}
