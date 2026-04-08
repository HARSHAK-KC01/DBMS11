package com.socilytix.api.dto.user;

import java.util.List;

public record UserProfileResponse(
    Long id,
    String fullName,
    String email,
    String themePreference,
    List<ConnectedAccountResponse> connectedPlatforms
) {}
