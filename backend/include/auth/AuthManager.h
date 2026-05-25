#ifndef AUTH_MANAGER_H
#define AUTH_MANAGER_H

#include "../../include/models/Employee.h"
#include <string>
#include <vector>

class AuthManager {
private:
    std::string empFile;
    Employee currentUser;
    bool isLoggedIn;

    std::vector<Employee> loadEmployees();

public:
    AuthManager(const std::string& filename);

    bool login(const std::string& empId, const std::string& password, const std::string& requiredRole);
    void logout();
    bool getIsLoggedIn() const;
    Employee getCurrentUser() const;

    // Password masking utility (simple console level)
    static std::string getMaskedPassword();
};

#endif // AUTH_MANAGER_H
