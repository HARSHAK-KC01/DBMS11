package com.socilytix.api.controller;

import com.socilytix.api.dto.auth.AuthResponse;
import com.socilytix.api.dto.auth.AuthActivityResponse;
import com.socilytix.api.dto.auth.LoginRequest;
import com.socilytix.api.dto.auth.RegisterRequest;
import com.socilytix.api.model.User;
import com.socilytix.api.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
        @Valid @RequestBody RegisterRequest request,
        HttpServletRequest httpServletRequest
    ) {
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(authService.register(request, httpServletRequest));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
        @Valid @RequestBody LoginRequest request,
        HttpServletRequest httpServletRequest
    ) {
        return ResponseEntity.ok(authService.login(request, httpServletRequest));
    }

    @GetMapping("/activity")
    public ResponseEntity<List<AuthActivityResponse>> activity(
        @AuthenticationPrincipal User user,
        @RequestParam(defaultValue = "20") int limit
    ) {
        return ResponseEntity.ok(authService.getAuthActivity(user, limit));
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(
        @AuthenticationPrincipal User user,
        @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
        HttpServletRequest httpServletRequest
    ) {
        authService.logout(user, extractBearerToken(authorizationHeader), httpServletRequest);
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(
        @RequestBody Map<String, String> payload
    ) {
        return ResponseEntity.ok(
            Map.of("message", "If the email exists, a reset link has been sent")
        );
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
        @RequestBody Map<String, String> payload
    ) {
        return ResponseEntity.ok(
            Map.of("message", "Password reset flow is enabled for next phase")
        );
    }

    private String extractBearerToken(String authorizationHeader) {
        if (
            authorizationHeader != null &&
            authorizationHeader.startsWith("Bearer ")
        ) {
            return authorizationHeader.substring(7);
        }
        return null;
    }
}
