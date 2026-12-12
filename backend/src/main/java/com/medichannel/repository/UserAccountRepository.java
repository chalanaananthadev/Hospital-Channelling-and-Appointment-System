package com.medichannel.repository;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.Collection;
import java.util.Optional;
import java.util.UUID;

public interface UserAccountRepository extends JpaRepository<UserAccount, UUID> {

    Optional<UserAccount> findByEmailHmac(String emailHmac);

    boolean existsByEmailHmac(String emailHmac);

    boolean existsByRole(Role role);

    long countByRoleAndActive(Role role, boolean active);

    long countByRoleInAndLockedUntilAfter(Collection<Role> roles, Instant instant);

    @Query("""
            SELECT u FROM UserAccount u
            WHERE u.role IN :roles
              AND (:roleFilter IS NULL OR u.role = :roleFilter)
              AND (:active IS NULL OR u.active = :active)
            ORDER BY u.createdAt DESC
            """)
    Page<UserAccount> listStaffAccounts(
            @Param("roles") Collection<Role> roles,
            @Param("roleFilter") Role roleFilter,
            @Param("active") Boolean active,
            Pageable pageable
    );
}
