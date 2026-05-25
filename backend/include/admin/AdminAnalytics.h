#ifndef ADMIN_ANALYTICS_H
#define ADMIN_ANALYTICS_H

#include "../../include/models/Employee.h"
#include <vector>
#include <string>

class AdminAnalytics {
private:
    std::string empFile;
    std::string payrollHistoryFile;

    std::vector<Employee> loadEmployees();

public:
    AdminAnalytics(const std::string& empFilename, const std::string& historyFilename);

    // CRUD operations for Admin
    void addEmployee(const Employee& emp);
    void editEmployee(const std::string& empId);
    void deleteEmployee(const std::string& empId);
    void viewAllEmployees();
    Employee searchEmployee(const std::string& empId);

    // Analytics
    void showTotalPayrollExpense();
    void showTotalEmployees();
    void showHighestPaidEmployee();
    void showCountryWisePayroll();
};

#endif // ADMIN_ANALYTICS_H
