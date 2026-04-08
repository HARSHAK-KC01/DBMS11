package com.socilytix.api.service;

import com.socilytix.api.model.AnalyticsData;
import com.socilytix.api.model.AppNotification;
import com.socilytix.api.model.PostInsight;
import com.socilytix.api.model.SocialAccount;
import com.socilytix.api.model.User;
import com.socilytix.api.model.enums.NotificationType;
import com.socilytix.api.model.enums.PlatformType;
import com.socilytix.api.repository.AnalyticsDataRepository;
import com.socilytix.api.repository.AppNotificationRepository;
import com.socilytix.api.repository.PostInsightRepository;
import com.socilytix.api.repository.SocialAccountRepository;
import com.socilytix.api.repository.UserRepository;
import jakarta.transaction.Transactional;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private static final String DEMO_EMAIL = "demo@socilytix.com";
    private static final String DEMO_NAME = "Socilytix Demo";
    private static final String DEMO_PASSWORD = "Password@123";

    private final UserRepository userRepository;
    private final SocialAccountRepository socialAccountRepository;
    private final AnalyticsDataRepository analyticsDataRepository;
    private final PostInsightRepository postInsightRepository;
    private final AppNotificationRepository appNotificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        User demoUser = userRepository
            .findByEmail(DEMO_EMAIL)
            .orElseGet(() ->
                userRepository.save(
                    User
                        .builder()
                        .fullName(DEMO_NAME)
                        .email(DEMO_EMAIL)
                        .passwordHash(passwordEncoder.encode(DEMO_PASSWORD))
                        .build()
                )
            );

        boolean shouldUpdateUser = false;
        if (!DEMO_NAME.equals(demoUser.getFullName())) {
            demoUser.setFullName(DEMO_NAME);
            shouldUpdateUser = true;
        }
        if (!passwordEncoder.matches(DEMO_PASSWORD, demoUser.getPasswordHash())) {
            demoUser.setPasswordHash(passwordEncoder.encode(DEMO_PASSWORD));
            shouldUpdateUser = true;
        }
        if (shouldUpdateUser) {
            demoUser = userRepository.save(demoUser);
        }

        if (
            !socialAccountRepository.existsByUserAndPlatform(
                demoUser,
                PlatformType.INSTAGRAM
            )
        ) {
            socialAccountRepository.save(
                SocialAccount
                    .builder()
                    .user(demoUser)
                    .platform(PlatformType.INSTAGRAM)
                    .platformUserId("socilytix_ig")
                    .active(true)
                    .build()
            );
        }

        if (
            !socialAccountRepository.existsByUserAndPlatform(
                demoUser,
                PlatformType.TWITTER_X
            )
        ) {
            socialAccountRepository.save(
                SocialAccount
                    .builder()
                    .user(demoUser)
                    .platform(PlatformType.TWITTER_X)
                    .platformUserId("socilytix_x")
                    .active(true)
                    .build()
            );
        }

        if (analyticsDataRepository.countByUser(demoUser) == 0) {
            long followers = 3200;
            for (int i = 30; i >= 0; i--) {
                long currentFollowers = followers + (30 - i) * 21L;
                analyticsDataRepository.save(
                    AnalyticsData
                        .builder()
                        .user(demoUser)
                        .meteredAt(Instant.now().minus(i, ChronoUnit.DAYS))
                        .followers(currentFollowers)
                        .engagementRate(4.1 + ((30 - i) * 0.03))
                        .impressions(56000 + ((30 - i) * 630L))
                        .reach(27000 + ((30 - i) * 390L))
                        .build()
                );
            }
        }

        if (postInsightRepository.countByUser(demoUser) == 0) {
            postInsightRepository.save(
                PostInsight
                    .builder()
                    .user(demoUser)
                    .platformPostId("ig-201")
                    .title("How we grew 32% in 30 days")
                    .likes(980)
                    .comments(144)
                    .shares(78)
                    .saves(220)
                    .publishedAt(Instant.now().minus(6, ChronoUnit.DAYS))
                    .build()
            );
            postInsightRepository.save(
                PostInsight
                    .builder()
                    .user(demoUser)
                    .platformPostId("x-455")
                    .title("7 content hooks that doubled engagement")
                    .likes(720)
                    .comments(86)
                    .shares(120)
                    .saves(96)
                    .publishedAt(Instant.now().minus(10, ChronoUnit.DAYS))
                    .build()
            );
            postInsightRepository.save(
                PostInsight
                    .builder()
                    .user(demoUser)
                    .platformPostId("ig-238")
                    .title("Carousel template for creator growth")
                    .likes(540)
                    .comments(71)
                    .shares(58)
                    .saves(182)
                    .publishedAt(Instant.now().minus(13, ChronoUnit.DAYS))
                    .build()
            );
        }

        if (appNotificationRepository.countByUser(demoUser) == 0) {
            appNotificationRepository.save(
                AppNotification
                    .builder()
                    .user(demoUser)
                    .type(NotificationType.WEEKLY_REPORT)
                    .message("Your weekly engagement report is ready")
                    .build()
            );
            appNotificationRepository.save(
                AppNotification
                    .builder()
                    .user(demoUser)
                    .type(NotificationType.ENGAGEMENT_ALERT)
                    .message("One of your posts is trending now")
                    .build()
            );
        }
    }
}
