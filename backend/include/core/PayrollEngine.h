#ifndef PAYROLL_ENGINE_H
#define PAYROLL_ENGINE_H

#include "../../include/models/Employee.h"
#include "../../include/core/TaxStrategy.h"
#include "../../include/core/CurrencyConverter.h"
#include "../../include/core/AttendanceManager.h"
#include <string>

class PayrollEngine {
private:
    CurrencyConverter converter;
    AttendanceManager attendance;
    int workingDaysPerMonth;

    TaxStrategy* getTaxStrategy(const std::string& country);

public:
    PayrollEngine();
    ~PayrollEngine() = default;

    void processPayroll(const Employee& emp, const std::string& month, const std::string& targetCurrency);
    void saveHistory(const std::string& empId, const std::string& month, double basic, double bonus, 
                     double tax, double deductions, double netSalary);
    
    AttendanceManager& getAttendanceManager() { return attendance; }
};

#endif // PAYROLL_ENGINE_H
