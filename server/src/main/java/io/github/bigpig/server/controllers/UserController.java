package io.github.bigpig.server.controllers;

import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Objects;

@RestController
public class UserController {

    @GetMapping("/api/user")
    public Map<String, Object> user(OAuth2AuthenticationToken auth) {
        return Map.of(
                "name", Objects.requireNonNull(auth.getPrincipal().getAttribute("name")),
                "email", Objects.requireNonNull(auth.getPrincipal().getAttribute("email")),
                "picture", Objects.requireNonNull(auth.getPrincipal().getAttribute("picture"))
        );
    }
}