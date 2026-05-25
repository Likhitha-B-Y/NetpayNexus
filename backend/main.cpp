#include "include/auth/AuthManager.h"
#include "include/admin/AdminAnalytics.h"
#include "include/core/PayrollEngine.h"
#include "include/utils/ConsoleUI.h"
#include "include/utils/FileManager.h"
#include "include/api/ApiServer.h"
#include <iostream>
#include <limits>

using namespace std;

void setupDummyDataIfEmpty() {
    // If employees.txt is empty, add a default admin and employee
    if (FileManager::readLines("data/employees.txt").empty()) {
        Employee admin("A101", "Admin User", "admin123", "Admin", "Management", "India", 100000, 5000);
        Employee emp("E101", "John Doe", "emp123", "Employee", "IT", "USA", 50000, 2000);
        
        FileManager::appendLine("data/employees.txt", admin.toCSV());
        FileManager::appendLine("data/employees.txt", emp.toCSV());
    }
}

void employeeMenu(const Employee& emp, PayrollEngine& payroll) {
    int choice;
    while(true) {
        ConsoleUI::printHeader("EMPLOYEE PORTAL: " + emp.getName());
        ConsoleUI::printMenu({"View Profile", "Mark Attendance", "View Attendance", "Generate Payslip"});
        
        if (!(cin >> choice)) {
            cin.clear(); cin.ignore(numeric_limits<streamsize>::max(), '\n');
            continue;
        }

        switch(choice) {
            case 1:
                ConsoleUI::printHeader("My Profile");
                cout << "ID: " << emp.getEmpId() << "\nName: " << emp.getName() 
                     << "\nDept: " << emp.getDepartment() << "\nCountry: " << emp.getCountry() << "\n";
                ConsoleUI::pause();
                break;
            case 2:
                payroll.getAttendanceManager().markAttendance(emp.getEmpId());
                ConsoleUI::printSuccess("Attendance marked for today!");
                ConsoleUI::pause();
                break;
            case 3: {
                int days = payroll.getAttendanceManager().getDaysPresent(emp.getEmpId());
                cout << "\nDays Present: " << days << "\n";
                ConsoleUI::pause();
                break;
            }
            case 4: {
                string currency;
                cout << "Enter currency code for payslip (INR, USD, GBP, EUR): ";
                cin >> currency;
                // Basic generation for current month
                payroll.processPayroll(emp, "MAY_2026", currency);
                ConsoleUI::pause();
                break;
            }
            case 0:
                return;
            default:
                ConsoleUI::printError("Invalid Choice");
                ConsoleUI::pause();
        }
    }
}

void adminMenu(const Employee& admin, AdminAnalytics& analytics, PayrollEngine& payroll) {
    int choice;
    while(true) {
        ConsoleUI::printHeader("ADMIN PORTAL: " + admin.getName());
        ConsoleUI::printMenu({"Add Employee", "Edit Employee", "Delete Employee", "View All Employees", "View Analytics"});
        
        if (!(cin >> choice)) {
            cin.clear(); cin.ignore(numeric_limits<streamsize>::max(), '\n');
            continue;
        }

        switch(choice) {
            case 1: {
                ConsoleUI::printHeader("Add New Employee");
                string id, name, pass, role, dept, country;
                double basic, bonus;
                cout << "Enter ID: "; cin >> id;
                cout << "Enter Name: "; cin.ignore(); getline(cin, name);
                cout << "Enter Password: "; cin >> pass;
                cout << "Enter Role (Admin/Employee): "; cin >> role;
                cout << "Enter Department: "; cin >> dept;
                cout << "Enter Country (India/USA/UK): "; cin >> country;
                cout << "Enter Basic Salary (in INR): "; cin >> basic;
                cout << "Enter Bonus: "; cin >> bonus;
                analytics.addEmployee(Employee(id, name, pass, role, dept, country, basic, bonus));
                ConsoleUI::pause();
                break;
            }
            case 2: {
                string id;
                cout << "Enter Employee ID to Edit: "; cin >> id;
                analytics.editEmployee(id);
                ConsoleUI::pause();
                break;
            }
            case 3: {
                string id;
                cout << "Enter Employee ID to Delete: "; cin >> id;
                analytics.deleteEmployee(id);
                ConsoleUI::pause();
                break;
            }
            case 4:
                analytics.viewAllEmployees();
                ConsoleUI::pause();
                break;
            case 5:
                ConsoleUI::printHeader("System Analytics");
                analytics.showTotalEmployees();
                analytics.showHighestPaidEmployee();
                analytics.showTotalPayrollExpense();
                analytics.showCountryWisePayroll();
                ConsoleUI::pause();
                break;
            case 0:
                return;
            default:
                ConsoleUI::printError("Invalid Choice");
                ConsoleUI::pause();
        }
    }
}

int main(int argc, char* argv[]) {
    setupDummyDataIfEmpty();

    if (argc > 1 && string(argv[1]) == "--api") {
        ApiServer::start(8080);
        return 0;
    }

    AuthManager auth("data/employees.txt");
    AdminAnalytics analytics("data/employees.txt", "data/payroll_history.txt");
    PayrollEngine payroll;

    int choice;
    while(true) {
        ConsoleUI::printHeader("NETPAY NEXUS - Enterprise Payroll System");
        ConsoleUI::printMenu({"Admin Login", "Employee Login", "Start API Server (Port 8080)"});
        
        if (!(cin >> choice)) {
            cin.clear(); cin.ignore(numeric_limits<streamsize>::max(), '\n');
            continue;
        }

        if (choice == 0) {
            cout << "Exiting system. Goodbye!\n";
            break;
        }

        if (choice == 3) {
            ApiServer::start(8080);
            break;
        }

        if (choice == 1 || choice == 2) {
            string id, pass, role = (choice == 1) ? "Admin" : "Employee";
            cout << "\nEnter " << role << " ID: ";
            cin >> id;
            cout << "Enter Password: ";
            pass = AuthManager::getMaskedPassword();

            if (auth.login(id, pass, role)) {
                ConsoleUI::printSuccess("Login Successful!");
                ConsoleUI::pause();
                
                if (role == "Admin") {
                    adminMenu(auth.getCurrentUser(), analytics, payroll);
                } else {
                    employeeMenu(auth.getCurrentUser(), payroll);
                }
                
                auth.logout();
            } else {
                ConsoleUI::printError("Invalid Credentials or Access Denied.");
                ConsoleUI::pause();
            }
        }
    }
    return 0;
}
