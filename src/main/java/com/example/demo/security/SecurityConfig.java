package com.example.demo.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

	@Bean
	PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	SecurityFilterChain securityFilterChain(HttpSecurity http, JsonSecurityHandlers handlers) throws Exception {
		http
			// Session cookie auth needs CSRF protection. Token is exposed in the XSRF-TOKEN cookie
			// and must be sent back by the client in the X-XSRF-TOKEN header.
			.csrf(csrf -> csrf
					.csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
					.csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler()))
			.addFilterAfter(new CsrfCookieFilter(), BasicAuthenticationFilter.class)

			.authorizeHttpRequests(auth -> auth
					// public: static login/dashboard shell, error dispatch, API docs, existing home ping
					.requestMatchers("/", "/error", "/login.html", "/dashboard.html",
							"/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs/**").permitAll()
					// employee APIs: authenticated AND holding an allowed role (otherwise 403)
					.requestMatchers("/api/employee/**").hasAnyRole("EMPLOYEE", "ADMIN")
					// everything else requires authentication (otherwise 401)
					.anyRequest().authenticated())

			// FR-AUTH-01/02/03/04: credentials are posted here and validated by Spring Security
			.formLogin(form -> form
					.loginPage("/login.html")
					.loginProcessingUrl("/api/auth/login")
					.successHandler(handlers)
					.failureHandler(handlers)
					.permitAll())

			// FR-AUTH-05: invalidate the session and tell the client to go back to login
			.logout(logout -> logout
					.logoutUrl("/api/auth/logout")
					.invalidateHttpSession(true)
					.clearAuthentication(true)
					.deleteCookies("JSESSIONID")
					.logoutSuccessHandler(handlers)
					.permitAll())

			// FR-AUTH-06: 401 when unauthenticated, 403 when authenticated but not allowed
			.exceptionHandling(ex -> ex
					.authenticationEntryPoint(handlers)
					.accessDeniedHandler(handlers));

		return http.build();
	}
}
