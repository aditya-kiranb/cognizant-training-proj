FROM maven:3.9-eclipse-temurin-17-alpine AS builder

WORKDIR /usr/src/app

COPY . /usr/src/app
RUN mvn package

FROM eclipse-temurin:17-jre-alpine

COPY --from=builder /usr/src/app/target/*.jar /app.jar

EXPOSE 8080

ENV SPRING_PROFILES_ACTIVE=prod

ENTRYPOINT ["java"]
CMD ["-jar", "/app.jar"]
