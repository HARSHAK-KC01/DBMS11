package com.socilytix.api.service;

import com.socilytix.api.model.AnalyticsData;
import com.socilytix.api.model.AppNotification;
import com.socilytix.api.model.User;
import com.socilytix.api.model.enums.NotificationType;
import com.socilytix.api.repository.AnalyticsDataRepository;
import com.socilytix.api.repository.AppNotificationRepository;
import com.socilytix.api.repository.UserRepository;
import jakarta.transaction.Transactional;
import java.time.Instant;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SocialSyncScheduler {

    private final UserRepository userRepository;
    private final AnalyticsDataRepository analyticsDataRepository;
    private final AppNotificationRepository appNotificationRepository;

    @Scheduled(fixedRateString = "${app.sync.fixed-rate-ms}")
    @Transactional
    public void syncAnalyticsSnapshots() {
        List<User> users = userRepository.findAll();
        ThreadLocalRandom random = ThreadLocalRandom.current();

        for (User user : users) {
            AnalyticsData latest = analyticsDataRepository
                .findTopByUserOrderByMeteredAtDesc(user)
                .orElse(null);

            long baseFollowers = latest == null ? 1200 : latest.getFollowers();
            long baseImpressions = latest == null ? 34500 : latest.getImpressions();
            long baseReach = latest == null ? 19800 : latest.getReach();
            double baseEngagement = latest == null ? 4.8 : latest.getEngagementRate();

            long newFollowers = Math.max(0, baseFollowers + random.nextLong(2, 34));
            long newImpressions = Math.max(
                0,
                baseImpressions + random.nextLong(120, 1200)
            );
            long newReach = Math.max(0, baseReach + random.nextLong(80, 750));
            double newEngagement = clamp(
                baseEngagement + random.nextDouble(-0.2, 0.2),
                0.1,
                100.0
            );

            AnalyticsData nextSnapshot = AnalyticsData
                .builder()
                .user(user)
                .meteredAt(Instant.now())
                .followers(newFollowers)
                .impressions(newImpressions)
                .reach(newReach)
                .engagementRate(newEngagement)
                .build();
            analyticsDataRepository.save(nextSnapshot);

            if (newFollowers % 1000 == 0) {
                appNotificationRepository.save(
                    AppNotification
                        .builder()
                        .user(user)
                        .type(NotificationType.GROWTH_MILESTONE)
                        .message("Milestone reached: " + newFollowers + " followers")
                        .build()
                );
            }
        }
    }

    private double clamp(double value, double min, double max) {
        if (value < min) {
            return min;
        }
        return Math.min(value, max);
    }
}
