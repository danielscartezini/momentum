package org.acme;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.hasSize;

@QuarkusTest
class GreetingResourceTest {
    @Test
    void testListHabitsEndpoint() {
        given()
          .when().get("/api/habits")
          .then()
             .statusCode(200)
             .body("$", hasSize(0));
    }

}