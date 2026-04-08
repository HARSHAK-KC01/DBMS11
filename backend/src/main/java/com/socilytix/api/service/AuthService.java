package com.socilytix.api.service;

import com.socilytix.api.dto.auth.AuthResponse;
import com.socilytix.api.dto.auth.AuthActivityResponse;
import com.socilytix.api.dto.auth.LoginRequest;
import com.socilytix.api.dto.auth.RegisterRequest;
import com.socilytix.api.model.User;
import com.socilytix.api.model.UserSession;
import com.socilytix.api.repository.UserSessionRepository;
import com.socilytix.api.repository.UserRepository;
import com.socilytix.api.security.JwtService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;
import java.time.Instant;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final UserSessionRepository userSessionRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse register(
        RegisterRequest request,
        HttpServletRequest httpRequest
    ) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalStateException("Email is already registered");
        }

        User user = User
            .builder()
            .fullName(request.fullName().trim())
            .email(request.email().trim().toLowerCase())
            .passwordHash(passwordEncoder.encode(request.password()))
            .build();

        User savedUser = userRepository.save(user);
        return createSessionAndBuildResponse(savedUser, httpRequest);
    }

    @Transactional
    public AuthResponse login(LoginRequest request, HttpServletRequest httpRequest) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.email().trim().toLowerCase(),
                request.password()
            )
        );

        User user = userRepository
            .findByEmail(request.email().trim().toLowerCase())
            .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        return createSessionAndBuildResponse(user, httpRequest);
    }

    @Transactional
    public void logout(
        User user,
        String rawToken,
        HttpServletRequest httpServletRequest
    ) {
        Instant now = Instant.now();
        if (rawToken != null && !rawToken.isBlank()) {
            String sessionId = jwtService.extractSessionId(rawToken);
            if (sessionId != null && !sessionId.isBlank()) {
                userSessionRepository
                    .findBySessionIdAndUser(sessionId, user)
                    .ifPresent(session -> {
                        session.setActive(false);
                        session.setLogoutAt(now);
                        session.setLogoutIp(extractClientIp(httpServletRequest));
                        session.setLogoutUserAgent(extractUserAgent(httpServletRequest));
                        userSessionRepository.save(session);
                    });
            }
        }

        user.setLastLogoutAt(now);
        userRepository.save(user);
    }

    public List<AuthActivityResponse> getAuthActivity(User user, int limit) {
        int safeLimit = Math.min(Math.max(limit, 1), 100);
        return userSessionRepository
            .findByUserOrderByLoginAtDesc(user, PageRequest.of(0, safeLimit))
            .stream()
            .map(session ->
                new AuthActivityResponse(
                    session.getEmailSnapshot(),
                    session.getFullNameSnapshot(),
                    session.getSessionId(),
                    session.getLoginAt(),
                    session.getLogoutAt(),
                    session.isActive(),
                    session.getLoginIp(),
                    session.getLogoutIp()
                )
            )
            .toList();
    }

    private AuthResponse createSessionAndBuildResponse(
        User user,
        HttpServletRequest httpRequest
    ) {
        Instant now = Instant.now();
        String sessionId = UUID.randomUUID().toString();

        Map<String, Object> claims = new HashMap<>();
        claims.put("sid", sessionId);
        String token = jwtService.generateToken(claims, user);

        UserSession session = UserSession
            .builder()
            .user(user)
            .sessionId(sessionId)
            .emailSnapshot(user.getEmail())
            .fullNameSnapshot(user.getFullName())
            .loginAt(now)
            .active(true)
            .loginIp(extractClientIp(httpRequest))
            .loginUserAgent(extractUserAgent(httpRequest))
            .build();
        userSessionRepository.save(session);

        user.setLastLoginAt(now);
        user.setLoginCount(user.getLoginCount() + 1);
        userRepository.save(user);

        return toAuthResponse(user, token);
    }

    private String extractClientIp(HttpServletRequest request) {
        if (request == null) {
            return null;
        }

        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }

        return request.getRemoteAddr();
    }

    private String extractUserAgent(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        return request.getHeader("User-Agent");
    }

    private AuthResponse toAuthResponse(User user, String token) {
        return new AuthResponse(
            token,
            "Bearer",
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getThemePreference().name()
        );
    }
}
