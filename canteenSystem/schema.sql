CREATE DATABASE canteen;

USE canteen;

CREATE TABLE foods(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
price INT,
delivery_time VARCHAR(50),
nature VARCHAR(50),
image VARCHAR(255)
);

INSERT INTO foods(name,price,delivery_time,nature,image) VALUES
('Veg Burger',80,'Delivery in 25-30 min','Breakfast','img/image.png'),
('Veg Roll',40,'Delivery in 25-30 min','Lunch','img/image1.png'),
('Paneer Roll',50,'Delivery in 25-30 min','Snacks','img/image2.png'),
('Chowmin',40,'Delivery in 25-30 min','Lunch','img/image3.png'),
('Butter Chicken',80,'Delivery in 25-30 min','Dinner','img/image.png');