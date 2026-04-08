package com.socilytix.api.dto.auth;

import java.time.Instant;

public record AuthActivityResponse(
    String email,
    String userName,
    String sessionId,
    Instant loginAt,
    Instant logoutAt,
    boolean active,
    String loginIp,
    String logoutIp
) {}
