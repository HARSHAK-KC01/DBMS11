package com.socilytix.api.repository;

import com.socilytix.api.model.SocialAccount;
import com.socilytix.api.model.User;
import com.socilytix.api.model.enums.PlatformType;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SocialAccountRepository extends JpaRepository<SocialAccount, Long> {

    List<SocialAccount> findByUser(User user);

    long countByUser(User user);

    boolean existsByUserAndPlatform(User user, PlatformType platform);
}
