package com.socilytix.api.service;

import com.socilytix.api.dto.user.ConnectedAccountResponse;
import com.socilytix.api.dto.user.UpdateProfileRequest;
import com.socilytix.api.dto.user.UserProfileResponse;
import com.socilytix.api.model.SocialAccount;
import com.socilytix.api.model.User;
import com.socilytix.api.model.enums.ThemePreference;
import com.socilytix.api.repository.SocialAccountRepository;
import com.socilytix.api.repository.UserRepository;
import jakarta.transaction.Transactional;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final SocialAccountRepository socialAccountRepository;

    public UserProfileResponse getProfile(User user) {
        List<SocialAccount> socialAccounts = socialAccountRepository.findByUser(user);
        return mapProfile(user, socialAccounts);
    }

    @Transactional
    public UserProfileResponse updateProfile(User user, UpdateProfileRequest request) {
        if (request.fullName() != null && !request.fullName().isBlank()) {
            user.setFullName(request.fullName().trim());
        }

        if (request.themePreference() != null && !request.themePreference().isBlank()) {
            try {
                ThemePreference preference = ThemePreference.valueOf(
                    request.themePreference().trim().toUpperCase()
                );
                user.setThemePreference(preference);
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException(
                    "themePreference must be DARK or LIGHT"
                );
            }
        }

        User updated = userRepository.save(user);
        List<SocialAccount> socialAccounts = socialAccountRepository.findByUser(updated);
        return mapProfile(updated, socialAccounts);
    }

    private UserProfileResponse mapProfile(User user, List<SocialAccount> socialAccounts) {
        List<ConnectedAccountResponse> connectedAccounts = socialAccounts
            .stream()
            .map(account ->
                new ConnectedAccountResponse(
                    account.getPlatform().name(),
                    account.getPlatformUserId(),
                    account.isActive(),
                    account.getLastSyncedAt()
                )
            )
            .toList();

        return new UserProfileResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getThemePreference().name(),
            connectedAccounts
        );
    }
}
