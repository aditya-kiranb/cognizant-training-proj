package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.example.demo.user.AppUser;
import com.example.demo.user.AppUserRepository;
import com.example.demo.user.Role;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class AuthenticationFlowTests {

	private static final String USERNAME = "test.employee";
	private static final String PASSWORD = "S3cret!pass";

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private AppUserRepository users;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@BeforeEach
	void createTestUser() {
		if (!users.existsByUsername(USERNAME)) {
			users.save(new AppUser(USERNAME, passwordEncoder.encode(PASSWORD), Role.EMPLOYEE, true));
		}
	}

	private MvcResult login(String username, String password) throws Exception {
		return mockMvc.perform(post("/api/auth/login").with(csrf())
				.param("username", username)
				.param("password", password)).andReturn();
	}

	@Test
	void unauthenticatedRequestToProtectedApiReturns401() throws Exception {
		mockMvc.perform(get("/api/employee/dashboard")).andExpect(status().isUnauthorized());
	}

	@Test
	void validLoginEstablishesSessionAndAllowsDashboardAccess() throws Exception {
		MvcResult result = login(USERNAME, PASSWORD);
		assertEquals(200, result.getResponse().getStatus());

		MockHttpSession session = (MockHttpSession) result.getRequest().getSession(false);

		mockMvc.perform(post("/api/auth/login").with(csrf()).param("username", USERNAME).param("password", PASSWORD))
				.andExpect(jsonPath("$.redirectUrl").value("/dashboard.html"));

		mockMvc.perform(get("/api/employee/dashboard").session(session))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.username").value(USERNAME));
	}

	@Test
	void invalidCredentialsReturnTheSameGenericError() throws Exception {
		MvcResult wrongPassword = login(USERNAME, "wrong-password");
		MvcResult unknownUser = login("no.such.user", "wrong-password");

		assertEquals(401, wrongPassword.getResponse().getStatus());
		assertEquals(401, unknownUser.getResponse().getStatus());
		assertEquals(wrongPassword.getResponse().getContentAsString(), unknownUser.getResponse().getContentAsString());
		assertTrue(wrongPassword.getResponse().getContentAsString().contains("Invalid username or password"));
	}

	@Test
	void logoutInvalidatesSession() throws Exception {
		MockHttpSession session = (MockHttpSession) login(USERNAME, PASSWORD).getRequest().getSession(false);

		mockMvc.perform(post("/api/auth/logout").with(csrf()).session(session))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.redirectUrl").value("/login.html"));

		assertTrue(session.isInvalid());
		mockMvc.perform(get("/api/employee/dashboard").session(session)).andExpect(status().isUnauthorized());
	}

	@Test
	@WithMockUser(roles = "GUEST")
	void authenticatedUserWithoutRequiredRoleGets403() throws Exception {
		mockMvc.perform(get("/api/employee/dashboard")).andExpect(status().isForbidden());
	}

	@Test
	void passwordIsStoredAsBcryptHash() {
		String stored = users.findByUsername(USERNAME).orElseThrow().getPassword();
		assertTrue(stored.startsWith("$2"));
	}
}
