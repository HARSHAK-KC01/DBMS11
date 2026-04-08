package com.socilytix.api.repository;

import com.socilytix.api.model.PostInsight;
import com.socilytix.api.model.User;
import java.util.List;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PostInsightRepository extends JpaRepository<PostInsight, Long> {

    long countByUser(User user);

    @Query(
        """
        select p
        from PostInsight p
        where p.user = :user
        order by (p.likes + p.comments + p.shares + p.saves) desc
        """
    )
    List<PostInsight> findTopByUserOrderByTotalEngagement(
        @Param("user") User user,
        Pageable pageable
    );
}
