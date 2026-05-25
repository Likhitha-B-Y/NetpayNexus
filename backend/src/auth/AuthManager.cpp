#include "../../include/auth/AuthManager.h"
#include "../../include/utils/FileManager.h"
#include <iostream>

#ifdef _WIN32
#include <conio.h>
#else
#include <termios.h>
#include <unistd.h>
#endif

using namespace std;

AuthManager::AuthManager(const string& filename) : empFile(filename), isLoggedIn(false) {}

vector<Employee> AuthManager::loadEmployees() {
    vector<Employee> emps;
    vector<string> lines = FileManager::readLines(empFile);
    for (const auto& line : lines) {
        emps.push_back(Employee::fromCSV(line));
    }
    return emps;
}

bool AuthManager::login(const string& empId, const string& password, const string& requiredRole) {
    vector<Employee> emps = loadEmployees();
    for (const auto& emp : emps) {
        if (emp.getEmpId() == empId && emp.getPassword() == password) {
            if (requiredRole == "Any" || emp.getRole() == requiredRole) {
                currentUser = emp;
                isLoggedIn = true;
                return true;
            } else {
                cout << "Access Denied. Role mismatch.\n";
                return false;
            }
        }
    }
    return false;
}

void AuthManager::logout() {
    isLoggedIn = false;
    currentUser = Employee(); // Reset to default
}

bool AuthManager::getIsLoggedIn() const { return isLoggedIn; }
Employee AuthManager::getCurrentUser() const { return currentUser; }

string AuthManager::getMaskedPassword() {
    string password = "";
#ifdef _WIN32
    char ch;
    while ((ch = _getch()) != '\r') { // Enter key is \r
        if (ch == '\b') { // Backspace
            if (password.length() > 0) {
                password.pop_back();
                cout << "\b \b";
            }
        } else {
            password += ch;
            cout << '*';
        }
    }
    cout << endl;
#else
    termios oldt;
    tcgetattr(STDIN_FILENO, &oldt);
    termios newt = oldt;
    newt.c_lflag &= ~ECHO;
    tcsetattr(STDIN_FILENO, TCSANOW, &newt);
    getline(cin, password);
    tcsetattr(STDIN_FILENO, TCSANOW, &oldt);
    cout << endl;
#endif
    return password;
}
