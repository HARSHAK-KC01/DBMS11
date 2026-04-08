package com.socilytix.api.service;

import com.socilytix.api.dto.notification.NotificationResponse;
import com.socilytix.api.model.User;
import com.socilytix.api.repository.AppNotificationRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final AppNotificationRepository appNotificationRepository;

    public List<NotificationResponse> getLatest(User user) {
        return appNotificationRepository
            .findTop20ByUserOrderByCreatedAtDesc(user)
            .stream()
            .map(notification ->
                new NotificationResponse(
                    notification.getId(),
                    notification.getType().name(),
                    notification.getMessage(),
                    notification.isRead(),
                    notification.getCreatedAt()
                )
            )
            .toList();
    }
}
