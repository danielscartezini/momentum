package org.acme;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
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

    @Test
    void testHabitCrudPersistsFrontendFields() {
        String habitId = given()
          .contentType("application/json")
          .body("""
              {
                "habitName": "Leitura",
                "habitDescription": "Ler diariamente",
                "color": "#34d399",
                "frequency": "Todos os dias",
                "reminderTime": "07:30",
                "reminderActive": true,
                "completedDates": ["2026-12-10"],
                "notes": [{"date": "2026-12-10", "tag": "Foco Alto", "content": "Concluído"}]
              }
              """)
          .when().post("/api/habits")
          .then()
             .statusCode(200)
             .body("habitName", equalTo("Leitura"))
             .body("color", equalTo("#34d399"))
             .body("completedDates[0]", equalTo("2026-12-10"))
             .body("notes[0].content", equalTo("Concluído"))
             .extract().path("id").toString();

        given()
          .when().get("/api/habits")
          .then()
             .statusCode(200)
             .body("find { it.id == " + habitId + " }.habitName", equalTo("Leitura"))
             .body("find { it.id == " + habitId + " }.notes[0].content", equalTo("Concluído"));

        given()
          .contentType("application/json")
          .body("""
              {
                "habitName": "Leitura atualizada",
                "habitDescription": "Ler todos os dias",
                "color": "#818cf8",
                "frequency": "Dias úteis",
                "reminderActive": false,
                "completedDates": [],
                "notes": []
              }
              """)
          .when().put("/api/habits/{id}", habitId)
          .then()
             .statusCode(200)
             .body("habitName", equalTo("Leitura atualizada"))
             .body("frequency", equalTo("Dias úteis"));

        given()
          .when().delete("/api/habits/{id}", habitId)
          .then()
             .statusCode(204);
    }

}