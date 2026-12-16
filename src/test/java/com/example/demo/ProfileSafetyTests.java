package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Properties;

import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

/**
 * Guards against accidentally shipping the demo credentials: the app must default to the
 * prod profile, and neither the default config nor prod may seed users.
 */
class ProfileSafetyTests {

	private Properties load(String resource) throws IOException {
		Properties properties = new Properties();
		try (InputStream in = new ClassPathResource(resource).getInputStream()) {
			properties.load(in);
		}
		return properties;
	}

	@Test
	void defaultProfileIsProd() throws IOException {
		assertEquals("prod", load("application.properties").getProperty("spring.profiles.default"));
	}

	@Test
	void userSeedingIsDisabledByDefault() throws IOException {
		assertEquals("false", load("application.properties").getProperty("app.seed.enabled"));
	}

	@Test
	void prodProfileNeverSeedsUsers() throws IOException {
		assertEquals("false", load("application-prod.properties").getProperty("app.seed.enabled"));
	}

	@Test
	void dockerImageActivatesProdProfile() throws IOException {
		String dockerfile = Files.readString(Path.of("Dockerfile"));
		assertTrue(dockerfile.contains("ENV SPRING_PROFILES_ACTIVE=prod"));
	}
}
