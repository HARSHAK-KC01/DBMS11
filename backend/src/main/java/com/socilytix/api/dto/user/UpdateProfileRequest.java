package com.socilytix.api.dto.user;

import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
    @Size(max = 120, message = "Full name must be at most 120 characters") String fullName,
    String themePreference
) {}
