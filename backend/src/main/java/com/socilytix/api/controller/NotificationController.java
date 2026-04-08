package com.socilytix.api.controller;

import com.socilytix.api.dto.notification.NotificationResponse;
import com.socilytix.api.model.User;
import com.socilytix.api.service.NotificationService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public List<NotificationResponse> getNotifications(
        @AuthenticationPrincipal User user
    ) {
        return notificationService.getLatest(user);
    }
}
