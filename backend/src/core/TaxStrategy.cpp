#include "../../include/core/TaxStrategy.h"

// Basic slab system for India
double IndiaTax::calculateTax(double salary) {
    if (salary <= 250000) return 0;
    if (salary <= 500000) return (salary - 250000) * 0.05;
    if (salary <= 1000000) return 12500 + (salary - 500000) * 0.20;
    return 112500 + (salary - 1000000) * 0.30;
}

// Basic bracket system for USA
double USATax::calculateTax(double salary) {
    if (salary <= 11000) return salary * 0.10;
    if (salary <= 44725) return 1100 + (salary - 11000) * 0.12;
    if (salary <= 95375) return 5147 + (salary - 44725) * 0.22;
    return 16290 + (salary - 95375) * 0.24; // simplified
}

// Basic bracket system for UK
double UKTax::calculateTax(double salary) {
    if (salary <= 12570) return 0;
    if (salary <= 50270) return (salary - 12570) * 0.20;
    if (salary <= 125140) return 7540 + (salary - 50270) * 0.40;
    return 37488 + (salary - 125140) * 0.45;
}
