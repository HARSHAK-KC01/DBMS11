package com.socilytix.api.dto.notification;

import java.time.Instant;

public record NotificationResponse(
    Long id,
    String type,
    String message,
    boolean read,
    Instant createdAt
) {}
