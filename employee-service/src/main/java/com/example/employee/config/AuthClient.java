package com.example.employee.config;
import java.util.Map;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
/** Asks the Authentication Service who owns the session cookie. No shared tables. */
@Component
public class AuthClient {
   public record Session(String username, String role) { }
   private static final Logger log = LoggerFactory.getLogger(AuthClient.class);
   private final RestClient restClient;
   public AuthClient(@Value("${auth.service.url}") String baseUrl) {
       this.restClient = RestClient.create(baseUrl);
   }
   public Optional<Session> session(String cookieHeader) {
       try {
           Map<?, ?> body = restClient.get()
                   .uri("/api/auth/me")
                   .header(HttpHeaders.COOKIE, cookieHeader)
                   .retrieve()
                   .body(Map.class);
           if (body == null || body.get("username") == null) {
               return Optional.empty();
           }
           return Optional.of(new Session((String) body.get("username"), (String) body.get("role")));
       } catch (RestClientException ex) {
           log.warn("Session check failed: {}", ex.getMessage());
           return Optional.empty();
       }
   }
}