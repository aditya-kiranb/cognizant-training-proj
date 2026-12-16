package com.example.demo.security;

import com.example.demo.user.AppUser;
import com.example.demo.user.AppUserRepository;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/**
 * Loads credentials from the authentication database so Spring Security can validate
 * them (FR-AUTH-02). Spring Security's DaoAuthenticationProvider compares the submitted
 * password with the stored BCrypt hash.
 */
@Service
public class JpaUserDetailsService implements UserDetailsService {

	private final AppUserRepository users;

	public JpaUserDetailsService(AppUserRepository users) {
		this.users = users;
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		AppUser user = users.findByUsername(username)
				.orElseThrow(() -> new UsernameNotFoundException("User not found"));
		return User.withUsername(user.getUsername())
				.password(user.getPassword())
				.roles(user.getRole().name())
				.disabled(!user.isEnabled())
				.build();
	}
}
