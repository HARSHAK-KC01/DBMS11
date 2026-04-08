package com.socilytix.api.repository;

import com.socilytix.api.model.AnalyticsData;
import com.socilytix.api.model.User;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnalyticsDataRepository extends JpaRepository<AnalyticsData, Long> {

    Optional<AnalyticsData> findTopByUserOrderByMeteredAtDesc(User user);

    long countByUser(User user);

    List<AnalyticsData> findByUserAndMeteredAtBetweenOrderByMeteredAtAsc(
        User user,
        Instant start,
        Instant end
    );
}
