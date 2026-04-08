package com.socilytix.api.dto.analytics;

import java.util.List;

public record PostsResponse(
    List<PostInsightResponse> posts
) {}
