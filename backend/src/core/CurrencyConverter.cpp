#include "../../include/core/CurrencyConverter.h"

CurrencyConverter::CurrencyConverter() : root(nullptr) {
    // Pre-populate with some standard rates against INR (Base)
    addCurrency("INR", 1.0);
    addCurrency("USD", 0.012);  // 1 INR = 0.012 USD
    addCurrency("GBP", 0.0095); // 1 INR = 0.0095 GBP
    addCurrency("EUR", 0.011);  // 1 INR = 0.011 EUR
}

CurrencyConverter::~CurrencyConverter() {
    destroyTree(root);
}

void CurrencyConverter::destroyTree(BSTNode* node) {
    if (node != nullptr) {
        destroyTree(node->left);
        destroyTree(node->right);
        delete node;
    }
}

BSTNode* CurrencyConverter::insertRec(BSTNode* node, std::string code, double rate) {
    if (node == nullptr) {
        return new BSTNode(code, rate);
    }
    if (code < node->currencyCode) {
        node->left = insertRec(node->left, code, rate);
    } else if (code > node->currencyCode) {
        node->right = insertRec(node->right, code, rate);
    } else {
        node->exchangeRate = rate; // Update if exists
    }
    return node;
}

void CurrencyConverter::addCurrency(std::string code, double rate) {
    root = insertRec(root, code, rate);
}

double CurrencyConverter::searchRec(BSTNode* node, std::string code) const {
    if (node == nullptr) return -1.0; // Not found
    if (node->currencyCode == code) return node->exchangeRate;
    if (node->currencyCode > code) return searchRec(node->left, code);
    return searchRec(node->right, code);
}

double CurrencyConverter::convertFromBase(double amount, std::string targetCode) const {
    double rate = searchRec(root, targetCode);
    if (rate == -1.0) return amount; // Default to returning original if not found
    return amount * rate;
}

double CurrencyConverter::convertToBase(double amount, std::string fromCode) const {
    double rate = searchRec(root, fromCode);
    if (rate == -1.0 || rate == 0) return amount;
    return amount / rate;
}
