#include "../../include/utils/ConsoleUI.h"
#include <iostream>
#include <iomanip>
#include <cstdlib>

using namespace std;

void ConsoleUI::printHeader(const string& title) {
    clearScreen();
    cout << "\n======================================================\n";
    cout << "  " << title << "\n";
    cout << "======================================================\n";
}

void ConsoleUI::printMenu(const vector<string>& options) {
    cout << "\n";
    for (size_t i = 0; i < options.size(); ++i) {
        cout << "  [" << (i + 1) << "] " << options[i] << "\n";
    }
    cout << "  [0] Exit / Back\n";
    cout << "\n------------------------------------------------------\n";
    cout << "Enter your choice: ";
}

void ConsoleUI::printSuccess(const string& message) {
    cout << "\n[SUCCESS] " << message << "\n";
}

void ConsoleUI::printError(const string& message) {
    cout << "\n[ERROR] " << message << "\n";
}

void ConsoleUI::printWarning(const string& message) {
    cout << "\n[WARNING] " << message << "\n";
}

void ConsoleUI::clearScreen() {
#ifdef _WIN32
    system("cls");
#else
    system("clear");
#endif
}

void ConsoleUI::pause() {
    cout << "\nPress Enter to continue...";
    cin.ignore(10000, '\n');
    cin.get();
}
