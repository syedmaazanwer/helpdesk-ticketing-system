# HelpDeskPro — IT Helpdesk Ticketing System

**Full-Stack Portfolio Project Documentation / README**

| Project Type | Full-stack web application |
|---|---|
| Tech Stack | React, Material UI, Node.js, Express.js, Microsoft SQL Server, Axios, Recharts, CSV Import/Export |
| Purpose | Manage IT support tickets, track incidents, monitor SLA due dates, and display helpdesk analytics |
| Status | Working local prototype with live SQL Server data and ticket management workflows |

---

## 1. Project Overview

HelpDeskPro is a full-stack IT helpdesk ticketing system built as a portfolio project using **React**, **Material UI**, **Node.js**, **Express.js**, and **Microsoft SQL Server**.

The application is designed to simulate a real IT service desk environment where support teams can track technical issues, manage ticket priorities, update ticket statuses, assign technicians, monitor SLA deadlines, and document resolution notes.

This project demonstrates practical skills in full-stack development, IT support workflows, service desk operations, SQL Server integration, REST API development, reporting dashboards, and CSV-based data workflows.

---

## 2. Key Features

- **Dashboard analytics:** Displays live helpdesk metrics including total tickets, open tickets, in-progress tickets, resolved tickets, high-priority tickets, and SLA breaches.
- **Ticket management:** Users can view, create, update, resolve, and delete IT support tickets.
- **SQL Server integration:** Ticket data is stored and retrieved from a Microsoft SQL Server database.
- **REST API backend:** Node.js and Express.js backend provides ticket CRUD endpoints.
- **Status and priority tracking:** Tickets can be categorized by status, priority, department, category, and assigned technician.
- **SLA tracking:** Tickets include SLA due dates and SLA breach logic.
- **Search and filtering:** Tickets can be searched and filtered by ticket number, title, user, department, category, status, and priority.
- **Reports page:** Provides ticket breakdowns and helpdesk summaries using live data.
- **Knowledge Base page:** Includes sample IT support articles for common troubleshooting scenarios.
- **CSV import/export:** Supports importing and exporting ticket records using CSV files.
- **Responsive UI:** Built with Material UI components for a clean and professional dashboard interface.
- **Portfolio demo mode:** Authentication is disabled so the application can be reviewed easily without login barriers.

---

## 3. Tech Stack

| Layer | Tools / Technologies |
|---|---|
| Frontend | React, JavaScript, Material UI, Axios, Recharts |
| Backend | Node.js, Express.js, CORS, dotenv |
| Database | Microsoft SQL Server, SQL Server Management Studio |
| CSV Processing | multer, csv-parser, json2csv |
| Development Tools | VS Code, Git, GitHub Desktop, npm |

---

## 4. Application Architecture

The application follows a simple three-layer architecture:

```text
React Frontend (localhost:3000)
        |
        | Axios API Requests
        v
Node.js / Express Backend (localhost:5001)
        |
        | mssql package
        v
Microsoft SQL Server Database
```

**Database:** `helpdesk_ticketing_db`  
**Main Table:** `Tickets`

---

## 5. Database Design

Main database used in this project:

**Database:** `helpdesk_ticketing_db`  
**Main Table:** `Tickets`

| Field | Purpose | Example |
|---|---|---|
| id | Unique ticket ID | 1 |
| ticket_number | Readable ticket number | HD-001 |
| title | Ticket title | Microsoft Teams login issue |
| description | Full issue description | User cannot sign in to Microsoft Teams |
| user_name | Requesting user | Alice Smith |
| user_email | User email address | alice@example.com |
| department | User department | IT |
| category | Issue category | Collaboration |
| priority | Ticket priority | High |
| status | Ticket status | Open |
| assigned_to | Assigned technician | Tech 1 |
| created_date | Ticket creation date | 2026-06-06 |
| sla_due_date | SLA deadline | 2026-06-09 |
| resolved_date | Resolution date | 2026-06-10 |
| resolution_notes | Technician resolution notes | Reconfigured account access |
| created_at | Record creation timestamp | Auto-generated |

---

## 6. API Endpoints

| Method | Endpoint | Purpose | Status |
|---|---|---|---|
| GET | `/api/health` | Check backend health | Working |
| GET | `/api/tickets` | Fetch all tickets | Working |
| GET | `/api/tickets/:id` | Fetch a single ticket | Working |
| POST | `/api/tickets` | Create a new ticket | Working |
| PUT | `/api/tickets/:id` | Update a ticket | Working |
| DELETE | `/api/tickets/:id` | Delete a ticket | Working |
| PATCH | `/api/tickets/:id/status` | Update ticket status | Working |
| PATCH | `/api/tickets/:id/resolve` | Mark a ticket as resolved | Working |
| POST | `/api/tickets/import-csv` | Import tickets from CSV | Working |
| GET | `/api/tickets/export-csv` | Export tickets as CSV | Working |

---

## 7. Local Setup Instructions

### Prerequisites

- Node.js and npm
- Git
- Microsoft SQL Server Developer or Express
- SQL Server Management Studio
- VS Code

---

## 8. Backend Setup

Create a local `.env` file inside the `backend` folder.

Example:

```env
PORT=5001
DB_SERVER=localhost
DB_NAME=helpdesk_ticketing_db
DB_USER=helpdesk_app
DB_PASSWORD=your_local_password
DB_PORT=1433
DB_ENCRYPT=false
DB_TRUST_CERT=true
```


Run the backend:

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5001
```

Test backend health:

```text
http://localhost:5001/api/health
```

Test tickets API:

```text
http://localhost:5001/api/tickets
```

---

## 9. Frontend Setup

Run the frontend:

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

If using a newer Node.js version and the older React scripts cause an OpenSSL error, run:

```bash
set NODE_OPTIONS=--openssl-legacy-provider
npm start
```

---

## 10. SQL Setup

The SQL schema and sample ticket data are located in:

```text
backend/sql/schema.sql
```

Run this script in SQL Server Management Studio to create the database, tables, and sample tickets.

The script creates:

- `helpdesk_ticketing_db`
- `Tickets` table
- sample IT support tickets

---

## 11. CSV Import Format

CSV files should follow this structure:

```csv
ticket_number,title,description,user_name,user_email,department,category,priority,status,assigned_to,created_date,sla_due_date,resolved_date,resolution_notes
HD-006,Outlook mailbox not syncing,User reports Outlook desktop client is not syncing new emails,Syed Test,test@example.com,IT,Microsoft 365,Medium,Open,Maaz Anwer,2026-06-06,2026-06-08,,
```

---

## 12. Screenshots

### 12.1 Dashboard Page

![Dashboard Page](screenshots/dashboard.png)

**Figure 1.** Dashboard showing live ticket totals, SLA breaches, status breakdown, priority breakdown, and department analytics.

### 12.2 Tickets Page

![Tickets Page](screenshots/tickets-page.png)

**Figure 2.** Tickets table showing records from SQL Server with search, filters, status chips, priority chips, and ticket actions.

### 12.3 Add/Edit Ticket Dialog

![Add/Edit Ticket Dialog](screenshots/add-ticket.png)

**Figure 3.** Material UI dialog used to create and update ticket records.

### 12.4 Ticket Details / Resolve Workflow

![Ticket Resolve Workflow](screenshots/tickets-resolve.png)

**Figure 4.** Ticket details and resolve workflow with resolution notes.

### 12.5 Knowledge Base Page

![Knowledge Base Page](screenshots/knowledge-base.png)

**Figure 5.** Knowledge Base page with common IT support troubleshooting articles.

### 12.6 Reports Page

![Reports Page](screenshots/reports.png)

**Figure 6.** Reports page showing ticket breakdowns and helpdesk analytics.

### 12.7 CSV Import/Export Page

![CSV Import Export Page](screenshots/csv-import-export.png)

**Figure 7.** CSV workflow page for importing and exporting helpdesk ticket datasets.

---

## 13. Why This Project Is Relevant

This project is relevant for **IT Support**, **Service Desk Analyst**, **Help Desk Technician**, **Application Support Analyst**, **Technical Support Specialist**, **Systems Support**, and **Junior Full-Stack Developer** roles.

It demonstrates hands-on understanding of:

- IT ticketing workflows
- Incident management
- Service desk operations
- Priority and status tracking
- SLA tracking
- User support documentation
- SQL Server database integration
- REST API development
- React frontend development
- Dashboard reporting
- CSV import/export workflows
- Technical troubleshooting and documentation

---

## 14. Future Improvements

- Add SQL-based user authentication and role-based access control.
- Add ticket comments and activity history.
- Add file attachment previews.
- Add pagination for large ticket volumes.
- Add advanced reporting and downloadable PDF reports.
- Add email notifications for SLA breaches.
- Add technician assignment rules.
- Add unit tests and API tests.
- Deploy frontend and backend to cloud hosting.

---

## 15. Author

**Syed Maaz Anwer**  
Master of Applied Science in Computer Engineering  
Memorial University of Newfoundland and Labrador  
GitHub: [syedmaazanwer](https://github.com/syedmaazanwer)
