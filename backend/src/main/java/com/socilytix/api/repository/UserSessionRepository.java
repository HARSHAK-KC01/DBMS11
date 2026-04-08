package com.socilytix.api.repository;

import com.socilytix.api.model.User;
import com.socilytix.api.model.UserSession;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserSessionRepository extends JpaRepository<UserSession, Long> {

    Optional<UserSession> findBySessionIdAndUser(String sessionId, User user);

    List<UserSession> findByUserOrderByLoginAtDesc(User user, Pageable pageable);

    long countByUserAndActiveTrue(User user);
}
