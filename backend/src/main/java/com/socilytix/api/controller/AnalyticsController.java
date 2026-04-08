package com.socilytix.api.controller;

import com.socilytix.api.dto.analytics.GrowthResponse;
import com.socilytix.api.dto.analytics.OverviewResponse;
import com.socilytix.api.dto.analytics.PostsResponse;
import com.socilytix.api.model.User;
import com.socilytix.api.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/overview")
    public OverviewResponse getOverview(@AuthenticationPrincipal User user) {
        return analyticsService.getOverview(user);
    }

    @GetMapping("/growth")
    public GrowthResponse getGrowth(
        @AuthenticationPrincipal User user,
        @RequestParam(defaultValue = "weekly") String range
    ) {
        return analyticsService.getGrowth(user, range);
    }

    @GetMapping("/posts")
    public PostsResponse getPosts(
        @AuthenticationPrincipal User user,
        @RequestParam(defaultValue = "5") int limit
    ) {
        return analyticsService.getTopPosts(user, limit);
    }
}
