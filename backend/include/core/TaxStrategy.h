#ifndef TAX_STRATEGY_H
#define TAX_STRATEGY_H

// Abstract Base Class (Interface)
class TaxStrategy {
public:
    virtual double calculateTax(double salary) = 0;
    virtual ~TaxStrategy() = default;
};

// Derived Classes for different countries
class IndiaTax : public TaxStrategy {
public:
    double calculateTax(double salary) override;
};

class USATax : public TaxStrategy {
public:
    double calculateTax(double salary) override;
};

class UKTax : public TaxStrategy {
public:
    double calculateTax(double salary) override;
};

#endif // TAX_STRATEGY_H
