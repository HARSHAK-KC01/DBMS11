package com.socilytix.api.dto.analytics;

public record PostInsightResponse(
    String title,
    long likes,
    long comments,
    long shares,
    long saves,
    long totalEngagement
) {}
