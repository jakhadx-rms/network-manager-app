-- ============================================================
-- Network Manager App - MySQL schema
-- NOTE: Spring Boot (spring.jpa.hibernate.ddl-auto=update) will
-- auto-create these tables on first run. This file is provided
-- for reference / manual setup if you prefer to create the
-- schema yourself.
-- ============================================================

CREATE DATABASE IF NOT EXISTS network_manager_db;
USE network_manager_db;

-- Single-role admin users (no other roles in this system)
CREATE TABLE IF NOT EXISTS admins (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Network / contact details
CREATE TABLE IF NOT EXISTS contacts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    domain_field VARCHAR(100),
    helping_possibility ENUM('LOW', 'MEDIUM', 'HIGH') NOT NULL,
    owner_id BIGINT NOT NULL,
    created_at DATETIME,
    updated_at DATETIME,
    CONSTRAINT fk_contact_owner FOREIGN KEY (owner_id) REFERENCES admins(id) ON DELETE CASCADE
);

-- Daily Task / Vision Path / Growth Project / Product Improvement board
CREATE TABLE IF NOT EXISTS tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description VARCHAR(1000),
    category ENUM('DAILY_TASK', 'VISION_PATH', 'GROWTH_PROJECT', 'PRODUCT_IMPROVEMENT') NOT NULL,
    status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED') NOT NULL DEFAULT 'PENDING',
    due_date DATE,
    owner_id BIGINT NOT NULL,
    created_at DATETIME,
    updated_at DATETIME,
    CONSTRAINT fk_task_owner FOREIGN KEY (owner_id) REFERENCES admins(id) ON DELETE CASCADE
);

CREATE INDEX idx_contacts_owner ON contacts(owner_id);
CREATE INDEX idx_tasks_owner_category ON tasks(owner_id, category);
