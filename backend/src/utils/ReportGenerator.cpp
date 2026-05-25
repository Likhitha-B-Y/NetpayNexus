#include "../../include/utils/ReportGenerator.h"
#include <fstream>
#include <iostream>
#include <iomanip>

using namespace std;

void ReportGenerator::generatePayslipText(const Employee& emp, const string& month, int daysPresent, 
                                          int totalDays, double gross, double tax, double deductions, 
                                          double net, const string& currency, double exchangeRate) {
    string filename = "reports/payslip_" + emp.getEmpId() + "_" + month + ".txt";
    ofstream file(filename);

    if (file.is_open()) {
        file << "========================================================\n";
        file << "                 NETPAY NEXUS PAYSLIP                   \n";
        file << "========================================================\n";
        file << "Month: " << month << "\n\n";
        
        file << "EMPLOYEE DETAILS:\n";
        file << "-----------------\n";
        file << "ID:           " << emp.getEmpId() << "\n";
        file << "Name:         " << emp.getName() << "\n";
        file << "Department:   " << emp.getDepartment() << "\n";
        file << "Country:      " << emp.getCountry() << "\n\n";

        file << "ATTENDANCE:\n";
        file << "-----------\n";
        file << "Total Days:   " << totalDays << "\n";
        file << "Days Present: " << daysPresent << "\n\n";

        file << "SALARY BREAKDOWN (Base: INR | Target: " << currency << " at " << exchangeRate << "):\n";
        file << "--------------------------------------------------------\n";
        file << fixed << setprecision(2);
        file << "Basic Salary: " << emp.getBasicSalary() << " INR\n";
        file << "Bonus:        " << emp.getBonus() << " INR\n";
        file << "Gross Salary: " << gross << " INR\n";
        file << "Tax Deducted: " << tax << " INR\n";
        file << "Absence Ded.: " << deductions << " INR\n";
        file << "--------------------------------------------------------\n";
        file << "NET SALARY:   " << net << " INR\n";
        
        if (currency != "INR") {
            double netConverted = net * exchangeRate;
            file << "NET SALARY (" << currency << "): " << netConverted << " " << currency << "\n";
        }
        
        file << "========================================================\n";
        file << "   System Generated Document. No signature required.    \n";
        file << "========================================================\n";
        
        file.close();
        cout << "Payslip generated: " << filename << "\n";
    } else {
        cout << "Error generating payslip text file.\n";
    }
}

void ReportGenerator::generatePayslipHTML(const Employee& emp, const string& month, int daysPresent, 
                                          int totalDays, double gross, double tax, double deductions, 
                                          double net, const string& currency, double exchangeRate) {
    string filename = "reports/payslip_" + emp.getEmpId() + "_" + month + ".html";
    ofstream file(filename);

    if (file.is_open()) {
        file << "<!DOCTYPE html>\n<html>\n<head>\n";
        file << "<title>Payslip - " << emp.getName() << "</title>\n";
        file << "<style>\n";
        file << "body { font-family: Arial, sans-serif; margin: 40px; background-color: #f4f4f9; }\n";
        file << ".payslip { background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); max-width: 600px; margin: auto; }\n";
        file << "h1 { color: #333; text-align: center; border-bottom: 2px solid #007BFF; padding-bottom: 10px; }\n";
        file << "table { width: 100%; border-collapse: collapse; margin-top: 20px; }\n";
        file << "th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }\n";
        file << "th { background-color: #007BFF; color: white; }\n";
        file << ".total { font-weight: bold; font-size: 1.2em; background-color: #f8f9fa; }\n";
        file << "</style>\n</head>\n<body>\n";
        
        file << "<div class='payslip'>\n";
        file << "<h1>NetPay Nexus Payslip</h1>\n";
        file << "<p><strong>Month:</strong> " << month << "</p>\n";
        
        file << "<h3>Employee Details</h3>\n";
        file << "<table>\n";
        file << "<tr><th>ID</th><td>" << emp.getEmpId() << "</td></tr>\n";
        file << "<tr><th>Name</th><td>" << emp.getName() << "</td></tr>\n";
        file << "<tr><th>Department</th><td>" << emp.getDepartment() << "</td></tr>\n";
        file << "<tr><th>Country</th><td>" << emp.getCountry() << "</td></tr>\n";
        file << "</table>\n";
        
        file << "<h3>Attendance</h3>\n";
        file << "<table>\n";
        file << "<tr><th>Total Working Days</th><td>" << totalDays << "</td></tr>\n";
        file << "<tr><th>Days Present</th><td>" << daysPresent << "</td></tr>\n";
        file << "</table>\n";
        
        file << "<h3>Salary Breakdown</h3>\n";
        file << "<table>\n";
        file << fixed << setprecision(2);
        file << "<tr><th>Basic Salary</th><td>" << emp.getBasicSalary() << " INR</td></tr>\n";
        file << "<tr><th>Bonus</th><td>" << emp.getBonus() << " INR</td></tr>\n";
        file << "<tr><th>Gross Salary</th><td>" << gross << " INR</td></tr>\n";
        file << "<tr><th>Tax Deducted</th><td style='color:red;'>- " << tax << " INR</td></tr>\n";
        file << "<tr><th>Absence Deduction</th><td style='color:red;'>- " << deductions << " INR</td></tr>\n";
        file << "<tr class='total'><th>Net Salary (INR)</th><td>" << net << " INR</td></tr>\n";
        
        if (currency != "INR") {
            double netConverted = net * exchangeRate;
            file << "<tr class='total' style='background-color:#d4edda;'><th>Net Salary (" << currency << ")</th><td>" << netConverted << " " << currency << "</td></tr>\n";
        }
        
        file << "</table>\n";
        file << "<p style='text-align:center; color:#777; margin-top:20px;'><small>System Generated Document.</small></p>\n";
        file << "</div>\n</body>\n</html>\n";
        
        file.close();
        cout << "HTML Payslip generated: " << filename << "\n";
    } else {
        cout << "Error generating payslip HTML file.\n";
    }
}
