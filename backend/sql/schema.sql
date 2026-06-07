-- Create database if not exists (SQL Server)
IF DB_ID('helpdesk_ticketing_db') IS NULL
BEGIN
    CREATE DATABASE helpdesk_ticketing_db;
END
GO

USE helpdesk_ticketing_db;
GO

IF OBJECT_ID('dbo.Tickets', 'U') IS NOT NULL
    DROP TABLE dbo.Tickets;
GO

CREATE TABLE dbo.Tickets (
    id INT IDENTITY(1,1) PRIMARY KEY,
    ticket_number NVARCHAR(30) NOT NULL,
    title NVARCHAR(150) NOT NULL,
    description NVARCHAR(MAX) NULL,
    user_name NVARCHAR(100) NULL,
    user_email NVARCHAR(150) NULL,
    department NVARCHAR(100) NULL,
    category NVARCHAR(80) NULL,
    priority NVARCHAR(50) NULL,
    status NVARCHAR(50) NULL,
    assigned_to NVARCHAR(100) NULL,
    created_date DATE NULL,
    sla_due_date DATE NULL,
    resolved_date DATE NULL,
    resolution_notes NVARCHAR(MAX) NULL,
    img NVARCHAR(255) NULL,
    created_at DATETIME DEFAULT GETDATE()
);
GO

IF OBJECT_ID('dbo.Users', 'U') IS NOT NULL
    DROP TABLE dbo.Users;
GO

CREATE TABLE dbo.Users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    first_name NVARCHAR(100) NULL,
    last_name NVARCHAR(100) NULL,
    email NVARCHAR(150) NOT NULL,
    password NVARCHAR(255) NOT NULL,
    role INT DEFAULT 0,
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- Insert sample tickets
INSERT INTO dbo.Tickets (ticket_number,title,description,user_name,user_email,department,category,priority,status,assigned_to,created_date,sla_due_date)
VALUES
('HD-001','Microsoft Teams login issue','User cannot login to Microsoft Teams','Alice Smith','alice.smith@example.com','IT','Collaboration','High','Open','Tech1',GETDATE(),DATEADD(day,3,GETDATE())),
('HD-002','Laptop running slow','Laptop performance degraded','Bob Jones','bob.jones@example.com','IT','Hardware','Medium','In Progress','Tech2',GETDATE(),DATEADD(day,5,GETDATE())),
('HD-003','VPN connection failure','Unable to connect to VPN','Charlie Lee','charlie.lee@example.com','Network','VPN','High','Open','Tech3',GETDATE(),DATEADD(day,2,GETDATE())),
('HD-004','Printer not responding','Office printer is offline','Dana White','dana.white@example.com','Facilities','Peripherals','Low','Open','Tech4',GETDATE(),DATEADD(day,7,GETDATE())),
('HD-005','MFA setup issue','User needs help configuring MFA','Eve Black','eve.black@example.com','Security','Authentication','High','Open','Tech1',GETDATE(),DATEADD(day,1,GETDATE()));
GO
