#ifndef REPORT_GENERATOR_H
#define REPORT_GENERATOR_H

#include "../../include/models/Employee.h"
#include <string>

class ReportGenerator {
public:
    static void generatePayslipText(const Employee& emp, const std::string& month, int daysPresent, 
                                    int totalDays, double gross, double tax, double deductions, 
                                    double net, const std::string& currency, double exchangeRate);

    static void generatePayslipHTML(const Employee& emp, const std::string& month, int daysPresent, 
                                    int totalDays, double gross, double tax, double deductions, 
                                    double net, const std::string& currency, double exchangeRate);
};

#endif // REPORT_GENERATOR_H
