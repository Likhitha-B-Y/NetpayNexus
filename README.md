# NetPay Nexus - Enterprise Payroll Management System

Welcome to the enterprise edition of **NetPay Nexus**, a fully modular and professional-grade Payroll and Employee Management System. This project features a robust **C++ Backend** engine and a modern, responsive **React Frontend** dashboard.

## 🚀 Project Overview

NetPay Nexus is designed to efficiently manage employee payroll, attendance, tax calculations (multi-country), and reporting.

### 🏗️ Architecture

The project is divided into two main components:
- **`backend/`**: A C++ console application handling the core business logic, flat-file data persistence, and report generation.
- **`frontend/`**: A React/Vite-based web application providing a beautiful, interactive dashboard for visualization and management.

---

## 💻 Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Language**: C++ (Standard C++11 or higher)
- **Data Persistence**: Custom flat-file database (CSV-like format using `|` delimiters)
- **Key Concepts Used**: Object-Oriented Programming (OOP), Polymorphism (Strategy Pattern for Taxes), Binary Search Tree (Currency Conversion).

---

## ⚙️ How to Run the Project

### 1. Running the Backend (C++)

The backend operates as an independent engine, processing data and generating reports in the `backend/reports/` and `backend/data/` directories.

**On Windows (PowerShell):**
```powershell
cd backend
.\build.ps1
.\NetPayNexus.exe
```

**On Linux / macOS:**
```bash
cd backend
make
./NetPayNexus
```

*Default Login Credentials (if database is empty on first run):*
- **Admin**: ID: `A101` | Pass: `admin123`
- **Employee**: ID: `E101` | Pass: `emp123`

### 2. Running the Frontend (React Web App)

The frontend visualizes the payroll system and provides an interactive UI.

**Prerequisites:** Node.js (v16+) installed.

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

---

## 💡 Core Backend Concepts (Viva Explanation Points)

### 1. Object-Oriented Programming (OOP) Principles
- **Encapsulation**: The `Employee` class hides data fields (`empId`, `password`, `salary`), exposing only necessary getters and setters. Data cannot be modified directly without passing through validation.
- **Polymorphism & Abstraction (Strategy Pattern)**: The tax calculation engine (`TaxStrategy`) uses an Abstract Base Class. `IndiaTax`, `USATax`, and `UKTax` all inherit and provide their unique implementation of `virtual double calculateTax()`. The `PayrollEngine` doesn't need to know *how* taxes are calculated.
- **Single Responsibility Principle (SRP)**: Each class does exactly one thing. `FileManager` handles file I/O, `ConsoleUI` handles console formatting, `ReportGenerator` builds payslips.

### 2. Data Structures & Algorithms (DSA)
- **Binary Search Tree (BST)**: The `CurrencyConverter` caches currency exchange rates using a custom BST. This allows for fast average `O(log N)` lookup of exchange rates.
- **Map / Hash Tables**: Used extensively in `AttendanceManager` (`std::map<std::string, int>`) for O(log N) mapping of `EmployeeID -> DaysPresent`.
- **Vectors**: `std::vector` is used to dynamically load and store lines from the flat-file database.

### 3. File Handling & Persistence
- **Custom CSV Serialization**: Data is persisted using pipe `|` delimiters to ensure data remains secure and structured across application restarts.
- **HTML Report Generation**: The backend generates **raw HTML strings to a `.html` file**, creating browser-renderable payslips alongside standard `.txt` records.

## Currency conversion

Payslip currency conversion now fetches the latest INR exchange rates from the Frankfurter API (`https://api.frankfurter.dev/v2/rates?base=INR&quotes=USD,GBP,EUR`). If the live request fails, the app automatically falls back to the built-in demo rates from `src/data/mockData.js`.

