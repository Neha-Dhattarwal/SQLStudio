DROP TABLE IF EXISTS students;

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    score INT
);

INSERT INTO students (name, age, score) VALUES
('Alice', 19, 86),
('Bob', 17, 72),
('Cathy', 20, 91),
('David', 18, 81);

DROP TABLE IF EXISTS sales;

CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    product VARCHAR(50),
    category VARCHAR(50),
    amount INT,
    month VARCHAR(15)
);

INSERT INTO sales (product, category, amount, month) VALUES
('Laptop', 'Electronics', 50000, 'January'),
('Mouse', 'Electronics', 1500, 'January'),
('T-shirt', 'Clothing', 700, 'January'),
('Laptop', 'Electronics', 40000, 'February'),
('T-shirt', 'Clothing', 900, 'February');

DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS managers;

CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50)
);

INSERT INTO departments (name) VALUES
('Engineering'),
('Sales'),
('HR');

CREATE TABLE managers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50)
);

INSERT INTO managers (name) VALUES
('Rohit'),
('Sneha'),
('Amir');

CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    department_id INT REFERENCES departments(id),
    manager_id INT REFERENCES managers(id)
);

INSERT INTO employees (name, department_id, manager_id) VALUES
('Ankit', 1, 1),
('Megha', 2, 2),
('Simran', 3, 3),
('Arjun', 1, 1);
