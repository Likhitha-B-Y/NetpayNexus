#include "../../include/models/Employee.h"
#include "../../include/utils/FileManager.h"
#include <sstream>

using namespace std;

Employee::Employee() : basicSalary(0.0), bonus(0.0) {}

Employee::Employee(string id, string n, string pass, string r, 
                   string dept, string ctry, double basic, double bns)
    : empId(id), name(n), password(pass), role(r), 
      department(dept), country(ctry), basicSalary(basic), bonus(bns) {}

string Employee::getEmpId() const { return empId; }
string Employee::getName() const { return name; }
string Employee::getPassword() const { return password; }
string Employee::getRole() const { return role; }
string Employee::getDepartment() const { return department; }
string Employee::getCountry() const { return country; }
double Employee::getBasicSalary() const { return basicSalary; }
double Employee::getBonus() const { return bonus; }

void Employee::setName(const string& n) { name = n; }
void Employee::setPassword(const string& pass) { password = pass; }
void Employee::setRole(const string& r) { role = r; }
void Employee::setDepartment(const string& dept) { department = dept; }
void Employee::setCountry(const string& ctry) { country = ctry; }
void Employee::setBasicSalary(double basic) { basicSalary = basic; }
void Employee::setBonus(double bns) { bonus = bns; }

string Employee::toCSV() const {
    ostringstream oss;
    oss << empId << "|" << name << "|" << password << "|" << role << "|" 
        << department << "|" << country << "|" << basicSalary << "|" << bonus;
    return oss.str();
}

Employee Employee::fromCSV(const string& csvLine) {
    vector<string> tokens = FileManager::split(csvLine, '|');
    if (tokens.size() >= 8) {
        return Employee(tokens[0], tokens[1], tokens[2], tokens[3], 
                        tokens[4], tokens[5], stod(tokens[6]), stod(tokens[7]));
    }
    return Employee();
}
