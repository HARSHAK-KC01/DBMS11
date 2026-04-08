package com.socilytix.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SocilytixApplication {

    public static void main(String[] args) {
        SpringApplication.run(SocilytixApplication.class, args);
    }
}
