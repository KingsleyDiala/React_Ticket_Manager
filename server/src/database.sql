-- Create a new database called 'tickets'
CREATE DATABASE tickets;

-- STUDENTS TABLE
CREATE TABLE students(
  id BIGINT PRIMARY KEY UNIQUE NOT NULL,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  gender VARCHAR(10),
  birthday DATE,
  email VARCHAR(40),
  telephone VARCHAR(20),
  address VARCHAR(100),
  city CHAR(30),
  date_created DATE NOT NULL DEFAULT CURRENT_DATE,
  time_created TIME NOT NULL DEFAULT CURRENT_TIME,
  postCode VARCHAR
);

-- TICKET TABLE
CREATE TABLE tickets(
  id BIGINT PRIMARY KEY UNIQUE NOT NULL,
  created_at DATE NOT NULL,
  student_id BIGINT REFERENCES students(id),
  units INTEGER NOT NULL,
  price NUMERIC NOT NULL,
  drive_type VARCHAR(20) NOT NULL,
  comment VARCHAR(200),
  payment_method VARCHAR(20),
  paid BOOLEAN
);

-- ORDER TABLE
CREATE TABLE orders(
  id BIGINT PRIMARY KEY UNIQUE,
  created_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_time TIME NOT NULL DEFAULT CURRENT_TIME
  -- userId INTEGER REFERENCES users(id),
  -- ticketId INTEGER REFERENCES tickets(id)
);

-- USERS TABLE
CREATE TABLE users(
  id BIGINT PRIMARY KEY UNIQUE,
  created_at DATE NOT NULL DEFAULT CURRENT_DATE,
  first_name VARCHAR(20),
  last_name VARCHAR(20),
  admin boolean NOT NULL,
  email VARCHAR(40) NOT NULL,
  password VARCHAR(200) NOT NULL
);

-- INVOICE TABLE
CREATE TABLE invoices (
  id BIGINT PRIMARY KEY UNIQUE,
  created_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_time TIME NOT NULL DEFAULT CURRENT_TIME,
  invoice_no VARCHAR(10) UNIQUE,
  ticket_id BIGINT REFERENCES tickets(id),
  student_id BIGINT REFERENCES students(id)
);