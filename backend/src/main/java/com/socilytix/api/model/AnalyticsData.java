package com.socilytix.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
    name = "analytics_data",
    indexes = {
        @Index(name = "idx_analytics_user_metered", columnList = "user_id,metered_at")
    }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "metered_at", nullable = false)
    private Instant meteredAt;

    @Column(nullable = false)
    private long followers;

    @Column(name = "engagement_rate", nullable = false)
    private double engagementRate;

    @Column(nullable = false)
    private long impressions;

    @Column(nullable = false)
    private long reach;

    @PrePersist
    void onCreate() {
        if (meteredAt == null) {
            meteredAt = Instant.now();
        }
    }
}
