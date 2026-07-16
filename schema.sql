-- Run this against your AWS RDS MySQL instance.
-- Example: mysql -h <rds-endpoint> -u <master-user> -p < schema.sql

CREATE DATABASE IF NOT EXISTS movie_db;
USE movie_db;

CREATE TABLE IF NOT EXISTS bookings (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(150)  NOT NULL,
  email         VARCHAR(150)  NOT NULL,
  movie_name    VARCHAR(150)  NOT NULL,
  seats         INT           NOT NULL,
  booking_date  DATE          NOT NULL,
  created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);