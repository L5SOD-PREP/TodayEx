CREATE DATABASE IF NOT EXISTS vrs;
USE vrs;

CREATE TABLE IF NOT EXISTS Customer (
    CustomerID INT PRIMARY KEY AUTO_INCREMENT,
    FullName VARCHAR(100) NOT NULL,
    NationalID VARCHAR(20) NOT NULL UNIQUE,
    Phone VARCHAR(15) NOT NULL,
    Email VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS Vehicle (
    VehicleID INT PRIMARY KEY AUTO_INCREMENT,
    PlateNumber VARCHAR(20) NOT NULL UNIQUE,
    Brand VARCHAR(50) NOT NULL,
    Model VARCHAR(50) NOT NULL,
    Year INT NOT NULL,
    VehicleType VARCHAR(50) NOT NULL,
    Status ENUM('Available', 'Reserved', 'Rented', 'Maintenance') NOT NULL DEFAULT 'Available'
);

CREATE TABLE IF NOT EXISTS User (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role ENUM('Admin', 'Employee') NOT NULL DEFAULT 'Employee'
);

CREATE TABLE IF NOT EXISTS ReservationRental (
    ReservationID INT PRIMARY KEY AUTO_INCREMENT,
    CustomerID INT NOT NULL,
    VehicleID INT NOT NULL,
    UserID INT NOT NULL,
    ReservationDate DATE NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    ReservationStatus ENUM('Pending', 'Approved', 'Cancelled') NOT NULL DEFAULT 'Pending',
    RentalDate DATE DEFAULT NULL,
    ReturnDate DATE DEFAULT NULL,
    RentalFee DECIMAL(10, 2) DEFAULT NULL,
    RentalStatus ENUM('Active', 'Completed', 'Cancelled') DEFAULT NULL,
    FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID) ON DELETE CASCADE,
    FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID) ON DELETE CASCADE,
    FOREIGN KEY (UserID) REFERENCES User(UserID) ON DELETE CASCADE
);

INSERT INTO User (Username, Password, Role) VALUES
('admin', '$2a$10$30lA1cGeuiz8fTB0LIvhp.utoaNZ11aTQu4WwUcN09PI2stDViLwa', 'Admin'),
('employee1', '$2a$10$30lA1cGeuiz8fTB0LIvhp.utoaNZ11aTQu4WwUcN09PI2stDViLwa', 'Employee');

INSERT INTO Customer (FullName, NationalID, Phone, Email) VALUES
('John Doe', '1234567890', '555-0101', 'john.doe@email.com'),
('Jane Smith', '0987654321', '555-0102', 'jane.smith@email.com'),
('Bob Johnson', '1122334455', '555-0103', 'bob.johnson@email.com');

INSERT INTO Vehicle (PlateNumber, Brand, Model, Year, VehicleType, Status) VALUES
('ABC-1234', 'Toyota', 'Corolla', 2022, 'Sedan', 'Available'),
('XYZ-5678', 'Honda', 'Civic', 2023, 'Sedan', 'Available'),
('DEF-9012', 'Ford', 'Ranger', 2022, 'Truck', 'Available'),
('GHI-3456', 'Suzuki', 'Swift', 2023, 'Hatchback', 'Available');

INSERT INTO ReservationRental (CustomerID, VehicleID, UserID, ReservationDate, StartDate, EndDate, ReservationStatus, RentalDate, ReturnDate, RentalFee, RentalStatus) VALUES
(1, 1, 1, '2024-01-15', '2024-01-20', '2024-01-25', 'Approved', '2024-01-20', '2024-01-25', 250.00, 'Completed'),
(2, 2, 2, '2024-02-01', '2024-02-05', '2024-02-10', 'Pending', NULL, NULL, NULL, NULL);
