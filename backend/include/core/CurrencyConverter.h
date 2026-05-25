#ifndef CURRENCY_CONVERTER_H
#define CURRENCY_CONVERTER_H

#include <string>

// Node for Binary Search Tree
struct BSTNode {
    std::string currencyCode;
    double exchangeRate; // Rate against base currency (e.g., INR)
    BSTNode* left;
    BSTNode* right;

    BSTNode(std::string code, double rate) 
        : currencyCode(code), exchangeRate(rate), left(nullptr), right(nullptr) {}
};

class CurrencyConverter {
private:
    BSTNode* root;

    // Helper functions for BST
    BSTNode* insertRec(BSTNode* node, std::string code, double rate);
    double searchRec(BSTNode* node, std::string code) const;
    void destroyTree(BSTNode* node);

public:
    CurrencyConverter();
    ~CurrencyConverter();

    // Insert a currency rate
    void addCurrency(std::string code, double rate);

    // Convert an amount from base currency (e.g. INR) to target currency
    double convertFromBase(double amount, std::string targetCode) const;

    // Convert an amount from target currency to base currency (INR)
    double convertToBase(double amount, std::string fromCode) const;
};

#endif // CURRENCY_CONVERTER_H
