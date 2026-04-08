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
    name = "user_sessions",
    indexes = {
        @Index(name = "idx_user_sessions_user_login", columnList = "user_id,login_at"),
        @Index(name = "idx_user_sessions_session_id", columnList = "session_id", unique = true)
    }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "session_id", nullable = false, unique = true, length = 64)
    private String sessionId;

    @Column(name = "email_snapshot", nullable = false, length = 160)
    private String emailSnapshot;

    @Column(name = "full_name_snapshot", nullable = false, length = 120)
    private String fullNameSnapshot;

    @Column(name = "login_at", nullable = false, updatable = false)
    private Instant loginAt;

    @Column(name = "logout_at")
    private Instant logoutAt;

    @Column(nullable = false)
    @Builder.Default
    private boolean active = true;

    @Column(name = "login_ip", length = 80)
    private String loginIp;

    @Column(name = "logout_ip", length = 80)
    private String logoutIp;

    @Column(name = "login_user_agent", length = 280)
    private String loginUserAgent;

    @Column(name = "logout_user_agent", length = 280)
    private String logoutUserAgent;

    @PrePersist
    void onCreate() {
        if (loginAt == null) {
            loginAt = Instant.now();
        }
    }
}
