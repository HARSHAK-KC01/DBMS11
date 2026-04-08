package com.socilytix.api.dto.user;

import java.time.Instant;

public record ConnectedAccountResponse(
    String platform,
    String platformUserId,
    boolean active,
    Instant lastSyncedAt
) {}
