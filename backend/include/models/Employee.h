#ifndef EMPLOYEE_H
#define EMPLOYEE_H

#include <string>
#include <vector>

class Employee {
private:
    std::string empId;
    std::string name;
    std::string password;
    std::string role; // "Admin" or "Employee"
    std::string department;
    std::string country; // "India", "USA", "UK"
    double basicSalary;
    double bonus;

public:
    // Constructors
    Employee();
    Employee(std::string id, std::string n, std::string pass, std::string r, 
             std::string dept, std::string ctry, double basic, double bns);

    // Getters
    std::string getEmpId() const;
    std::string getName() const;
    std::string getPassword() const;
    std::string getRole() const;
    std::string getDepartment() const;
    std::string getCountry() const;
    double getBasicSalary() const;
    double getBonus() const;

    // Setters
    void setName(const std::string& n);
    void setPassword(const std::string& pass);
    void setRole(const std::string& r);
    void setDepartment(const std::string& dept);
    void setCountry(const std::string& ctry);
    void setBasicSalary(double basic);
    void setBonus(double bns);

    // Serialization for File Handling
    std::string toCSV() const;
    static Employee fromCSV(const std::string& csvLine);
};

#endif // EMPLOYEE_H
