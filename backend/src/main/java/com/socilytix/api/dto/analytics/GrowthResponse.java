package com.socilytix.api.dto.analytics;

import java.util.List;

public record GrowthResponse(
    String range,
    List<GrowthPoint> points
) {}
