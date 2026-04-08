package com.socilytix.api.repository;

import com.socilytix.api.model.AppNotification;
import com.socilytix.api.model.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppNotificationRepository extends JpaRepository<AppNotification, Long> {

    List<AppNotification> findTop20ByUserOrderByCreatedAtDesc(User user);

    long countByUser(User user);
}
