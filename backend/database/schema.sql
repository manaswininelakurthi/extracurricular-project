-- Database: extracurricular_db
-- Drop database if exists and create new
DROP DATABASE IF EXISTS extracurricular_db;
CREATE DATABASE extracurricular_db;
USE extracurricular_db;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') DEFAULT 'student',
    student_id VARCHAR(50),
    department VARCHAR(100),
    year INT,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Events/Activities table
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category ENUM('club', 'sport', 'cultural', 'technical', 'social', 'other') NOT NULL,
    event_date DATE NOT NULL,
    event_time TIME,
    venue VARCHAR(200),
    max_participants INT,
    current_participants INT DEFAULT 0,
    coordinator_id INT,
    status ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (coordinator_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Event Registrations table
CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    student_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('registered', 'attended', 'absent', 'cancelled') DEFAULT 'registered',
    attendance_marked BOOLEAN DEFAULT FALSE,
    feedback TEXT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (event_id, student_id)
);

-- Notifications table
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('event_reminder', 'registration_confirm', 'event_update', 'general') DEFAULT 'general',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Participation Points table
CREATE TABLE participation_points (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    event_id INT NOT NULL,
    points INT DEFAULT 10,
    awarded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Insert sample admin user (password: admin123)
INSERT INTO users (name, email, password, role, department) VALUES
('Admin User', 'admin@college.edu', '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', 'admin', 'Administration');

-- Insert sample student users (password: student123)
INSERT INTO users (name, email, password, role, student_id, department, year, phone) VALUES
('John Doe', 'john@student.edu', '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', 'student', 'STU001', 'Computer Science', 2, '1234567890'),
('Jane Smith', 'jane@student.edu', '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', 'student', 'STU002', 'Electronics', 3, '1234567891'),
('Alice Johnson', 'alice@student.edu', '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', 'student', 'STU003', 'Mechanical', 2, '1234567892');

-- Insert sample events
INSERT INTO events (title, description, category, event_date, event_time, venue, max_participants, coordinator_id, status, image_url) VALUES
('Annual Tech Fest', 'College technical festival featuring competitions, workshops and exhibitions', 'technical', '2025-12-15', '09:00:00', 'Main Auditorium', 500, 1, 'upcoming', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'),
('Basketball Tournament', 'Inter-department basketball championship', 'sport', '2025-12-01', '14:00:00', 'Sports Complex', 80, 1, 'upcoming', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800'),
('Drama Club Performance', 'Annual theatrical performance by drama club', 'cultural', '2025-12-20', '18:00:00', 'College Theater', 200, 1, 'upcoming', 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800'),
('Coding Workshop', 'Hands-on workshop on web development with React', 'technical', '2025-11-30', '10:00:00', 'Computer Lab 1', 40, 1, 'upcoming', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800'),
('Music Festival', 'Live music performances and band competitions', 'cultural', '2025-12-25', '17:00:00', 'Open Ground', 300, 1, 'upcoming', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800'),
('Environment Awareness Camp', 'Social initiative for environmental conservation', 'social', '2025-12-05', '08:00:00', 'City Park', 100, 1, 'upcoming', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800');

-- Insert sample registrations
INSERT INTO registrations (event_id, student_id, status) VALUES
(1, 2, 'registered'),
(1, 3, 'registered'),
(2, 2, 'registered'),
(4, 3, 'registered'),
(4, 4, 'registered');

-- Update current participants count
UPDATE events e SET e.current_participants = (
    SELECT COUNT(*) FROM registrations r WHERE r.event_id = e.id AND r.status != 'cancelled'
);

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type) VALUES
(2, 'Registration Confirmed', 'You have successfully registered for Annual Tech Fest', 'registration_confirm'),
(3, 'Event Reminder', 'Annual Tech Fest is scheduled for 2025-12-15', 'event_reminder');
