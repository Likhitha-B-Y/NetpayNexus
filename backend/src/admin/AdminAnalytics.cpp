#include "../../include/admin/AdminAnalytics.h"
#include "../../include/utils/FileManager.h"
#include "../../include/utils/ConsoleUI.h"
#include <iostream>
#include <iomanip>
#include <map>

using namespace std;

AdminAnalytics::AdminAnalytics(const string& empFilename, const string& historyFilename) 
    : empFile(empFilename), payrollHistoryFile(historyFilename) {}

vector<Employee> AdminAnalytics::loadEmployees() {
    vector<Employee> emps;
    vector<string> lines = FileManager::readLines(empFile);
    for (const auto& line : lines) {
        emps.push_back(Employee::fromCSV(line));
    }
    return emps;
}

void AdminAnalytics::addEmployee(const Employee& emp) {
    // Check if ID exists
    vector<Employee> emps = loadEmployees();
    for(const auto& e : emps) {
        if(e.getEmpId() == emp.getEmpId()) {
            ConsoleUI::printError("Employee ID already exists!");
            return;
        }
    }
    
    FileManager::appendLine(empFile, emp.toCSV());
    ConsoleUI::printSuccess("Employee Added Successfully!");
}

void AdminAnalytics::editEmployee(const string& empId) {
    vector<Employee> emps = loadEmployees();
    bool found = false;
    for (auto& emp : emps) {
        if (emp.getEmpId() == empId) {
            found = true;
            cout << "\nEditing Employee: " << empId << "\n";
            string temp; double tempD;
            cout << "Enter new Name (or press Enter to keep '" << emp.getName() << "'): ";
            getline(cin >> ws, temp);
            if(!temp.empty()) emp.setName(temp);
            
            cout << "Enter new Basic Salary: ";
            cin >> tempD;
            emp.setBasicSalary(tempD);
            
            break;
        }
    }

    if (found) {
        vector<string> lines;
        for (const auto& emp : emps) {
            lines.push_back(emp.toCSV());
        }
        FileManager::writeLines(empFile, lines);
        ConsoleUI::printSuccess("Employee Updated Successfully!");
    } else {
        ConsoleUI::printError("Employee Not Found!");
    }
}

void AdminAnalytics::deleteEmployee(const string& empId) {
    vector<Employee> emps = loadEmployees();
    vector<string> lines;
    bool found = false;

    for (const auto& emp : emps) {
        if (emp.getEmpId() != empId) {
            lines.push_back(emp.toCSV());
        } else {
            found = true;
        }
    }

    if (found) {
        FileManager::writeLines(empFile, lines);
        ConsoleUI::printSuccess("Employee Deleted Successfully!");
    } else {
        ConsoleUI::printError("Employee Not Found!");
    }
}

void AdminAnalytics::viewAllEmployees() {
    vector<Employee> emps = loadEmployees();
    ConsoleUI::printHeader("All Employees");
    cout << left << setw(10) << "ID" << setw(20) << "Name" << setw(15) << "Department" << setw(10) << "Country" << "Salary\n";
    cout << string(65, '-') << "\n";
    for (const auto& emp : emps) {
        cout << left << setw(10) << emp.getEmpId() 
             << setw(20) << emp.getName() 
             << setw(15) << emp.getDepartment() 
             << setw(10) << emp.getCountry() 
             << emp.getBasicSalary() << "\n";
    }
}

Employee AdminAnalytics::searchEmployee(const string& empId) {
    vector<Employee> emps = loadEmployees();
    for (const auto& emp : emps) {
        if (emp.getEmpId() == empId) {
            return emp;
        }
    }
    return Employee(); // Return empty employee if not found
}

void AdminAnalytics::showTotalEmployees() {
    vector<Employee> emps = loadEmployees();
    cout << "\nTotal Active Employees: " << emps.size() << "\n";
}

void AdminAnalytics::showTotalPayrollExpense() {
    vector<string> lines = FileManager::readLines(payrollHistoryFile);
    double totalNet = 0;
    for (const auto& line : lines) {
        vector<string> parts = FileManager::split(line, '|');
        if (parts.size() >= 7) {
            totalNet += stod(parts[6]); // NET_SALARY is index 6
        }
    }
    cout << "Total Payroll Expense (Lifetime in INR): " << fixed << setprecision(2) << totalNet << " INR\n";
}

void AdminAnalytics::showHighestPaidEmployee() {
    vector<Employee> emps = loadEmployees();
    if(emps.empty()) return;
    
    Employee highest = emps[0];
    for (const auto& emp : emps) {
        if (emp.getBasicSalary() > highest.getBasicSalary()) {
            highest = emp;
        }
    }
    cout << "\nHighest Paid Employee: " << highest.getName() << " (" << highest.getEmpId() << ") with " << highest.getBasicSalary() << " INR basic.\n";
}

void AdminAnalytics::showCountryWisePayroll() {
    vector<Employee> emps = loadEmployees();
    map<string, double> countryTotal;
    
    for (const auto& emp : emps) {
        countryTotal[emp.getCountry()] += emp.getBasicSalary();
    }
    
    cout << "\nCountry-Wise Total Basic Salary (INR):\n";
    for (const auto& pair : countryTotal) {
        cout << pair.first << ": " << fixed << setprecision(2) << pair.second << " INR\n";
    }
}
