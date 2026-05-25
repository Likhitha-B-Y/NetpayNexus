#include "../../include/core/PayrollEngine.h"
#include "../../include/utils/ReportGenerator.h"
#include "../../include/utils/FileManager.h"
#include <iostream>
#include <sstream>

using namespace std;

PayrollEngine::PayrollEngine() : attendance("data/attendance.txt"), workingDaysPerMonth(22) {
}

TaxStrategy* PayrollEngine::getTaxStrategy(const string& country) {
    if (country == "India") return new IndiaTax();
    if (country == "USA") return new USATax();
    if (country == "UK") return new UKTax();
    return new IndiaTax(); // Default fallback
}

void PayrollEngine::processPayroll(const Employee& emp, const string& month, const string& targetCurrency) {
    // 1. Calculate Gross Salary (in Base Currency: INR)
    double grossSalary = emp.getBasicSalary() + emp.getBonus();

    // 2. Calculate Deductions (Attendance)
    double deductions = attendance.calculateDeduction(emp.getEmpId(), emp.getBasicSalary(), workingDaysPerMonth);

    // 3. Calculate Tax (Using Strategy Pattern based on Employee Country)
    TaxStrategy* taxStrategy = getTaxStrategy(emp.getCountry());
    
    // Tax is calculated on annualized gross roughly, but here we simplify for monthly
    // Assume basic is annual for the tax formula or scale up.
    // Let's assume the basic salary in Employee is ANNUALized for tax calculation to make sense.
    // Or, we just pass gross * 12 to tax strategy, then divide by 12.
    double annualizedGross = (grossSalary - deductions) * 12; 
    double annualTax = taxStrategy->calculateTax(annualizedGross);
    double monthlyTax = annualTax / 12.0;

    delete taxStrategy; // Free allocated strategy

    if (monthlyTax < 0) monthlyTax = 0;

    // 4. Calculate Net Salary
    double netSalary = grossSalary - deductions - monthlyTax;
    if (netSalary < 0) netSalary = 0;

    // 5. Save History
    saveHistory(emp.getEmpId(), month, emp.getBasicSalary(), emp.getBonus(), monthlyTax, deductions, netSalary);

    // 6. Currency Conversion (If requested currency is different from INR)
    double exchangeRate = 1.0;
    if (targetCurrency != "INR") {
        exchangeRate = converter.convertFromBase(1.0, targetCurrency);
    }

    // 7. Generate Payslips
    int daysPresent = attendance.getDaysPresent(emp.getEmpId());
    ReportGenerator::generatePayslipText(emp, month, daysPresent, workingDaysPerMonth, 
                                         grossSalary, monthlyTax, deductions, netSalary, targetCurrency, exchangeRate);
                                         
    ReportGenerator::generatePayslipHTML(emp, month, daysPresent, workingDaysPerMonth, 
                                         grossSalary, monthlyTax, deductions, netSalary, targetCurrency, exchangeRate);
}

void PayrollEngine::saveHistory(const string& empId, const string& month, double basic, double bonus, 
                                double tax, double deductions, double netSalary) {
    ostringstream oss;
    // EMP_ID|MONTH|BASIC|BONUS|TAX|DEDUCTION|NET_SALARY
    oss << empId << "|" << month << "|" << basic << "|" << bonus << "|" 
        << tax << "|" << deductions << "|" << netSalary;
    FileManager::appendLine("data/payroll_history.txt", oss.str());
}
