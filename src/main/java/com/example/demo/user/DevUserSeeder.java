package com.example.demo.user;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates demo users so the login flow can be tried locally. Only active when
 * {@code app.seed.enabled=true} (set in the dev profile, never in prod). Idempotent.
 */
@Component
@ConditionalOnProperty(prefix = "app.seed", name = "enabled", havingValue = "true")
public class DevUserSeeder implements CommandLineRunner {

	private static final Logger log = LoggerFactory.getLogger(DevUserSeeder.class);

	private final AppUserRepository users;
	private final PasswordEncoder passwordEncoder;
	private final String employeePassword;
	private final String adminPassword;

	public DevUserSeeder(AppUserRepository users, PasswordEncoder passwordEncoder,
			@Value("${app.seed.employee-password}") String employeePassword,
			@Value("${app.seed.admin-password}") String adminPassword) {
		this.users = users;
		this.passwordEncoder = passwordEncoder;
		this.employeePassword = employeePassword;
		this.adminPassword = adminPassword;
	}

	@Override
	public void run(String... args) {
		seed("employee", employeePassword, Role.EMPLOYEE);
		seed("admin", adminPassword, Role.ADMIN);
	}

	private void seed(String username, String rawPassword, Role role) {
		if (!users.existsByUsername(username)) {
			users.save(new AppUser(username, passwordEncoder.encode(rawPassword), role, true));
			log.info("Seeded demo user '{}' with role {}", username, role);
		}
	}
}
