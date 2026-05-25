#include "../../include/api/ApiServer.h"
#include "../../include/vendor/httplib.h"
#include "../../include/vendor/json.hpp"
#include "../../include/models/Employee.h"
#include "../../include/utils/FileManager.h"
#include "../../include/core/PayrollEngine.h"
#include "../../include/admin/AdminAnalytics.h"

#include <iostream>
#include <vector>
#include <string>

using json = nlohmann::json;

// Helper to convert Employee to JSON
json employeeToJson(const Employee& emp) {
    return {
        {"id", emp.getEmpId()},
        {"name", emp.getName()},
        {"role", emp.getRole()},
        {"department", emp.getDepartment()},
        {"country", emp.getCountry()},
        {"basicSalary", emp.getBasicSalary()},
        {"bonus", emp.getBonus()}
    };
}

void ApiServer::start(int port) {
    httplib::Server svr;

    // CORS handler middleware
    auto set_cors = [](httplib::Response& res) {
        res.set_header("Access-Control-Allow-Origin", "*");
        res.set_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        res.set_header("Access-Control-Allow-Headers", "Content-Type");
    };

    // Handle OPTIONS requests for all routes for CORS preflight
    svr.Options(R"(.*)", [&set_cors](const httplib::Request&, httplib::Response& res) {
        set_cors(res);
        res.status = 204;
    });

    // POST /api/auth/login
    svr.Post("/api/auth/login", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        try {
            auto body = json::parse(req.body);
            std::string id = body["id"];
            std::string password = body["password"];
            std::string role = body["role"];

            std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
            bool found = false;
            for (const auto& line : lines) {
                Employee emp = Employee::fromCSV(line);
                if (emp.getEmpId() == id && emp.getPassword() == password && emp.getRole() == role) {
                    res.status = 200;
                    res.set_content(employeeToJson(emp).dump(), "application/json");
                    found = true;
                    break;
                }
            }
            if (!found) {
                res.status = 401;
                res.set_content(R"({"error":"Invalid credentials"})", "application/json");
            }
        } catch (...) {
            res.status = 400;
            res.set_content(R"({"error":"Bad Request"})", "application/json");
        }
    });

    // GET /api/employees
    svr.Get("/api/employees", [&set_cors](const httplib::Request&, httplib::Response& res) {
        set_cors(res);
        json arr = json::array();
        std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
        for (const auto& line : lines) {
            Employee emp = Employee::fromCSV(line);
            arr.push_back(employeeToJson(emp));
        }
        res.set_content(arr.dump(), "application/json");
    });

    // GET /api/employees/:id
    svr.Get(R"(/api/employees/([^/]+))", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        std::string id = req.matches[1];
        std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
        bool found = false;
        for (const auto& line : lines) {
            Employee emp = Employee::fromCSV(line);
            if (emp.getEmpId() == id) {
                res.set_content(employeeToJson(emp).dump(), "application/json");
                found = true;
                break;
            }
        }
        if (!found) {
            res.status = 404;
            res.set_content(R"({"error":"Not found"})", "application/json");
        }
    });

    // POST /api/employees
    svr.Post("/api/employees", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        try {
            auto body = json::parse(req.body);
            Employee newEmp(
                body.value("id", ""),
                body.value("name", ""),
                body.value("password", ""),
                body.value("role", "Employee"),
                body.value("department", ""),
                body.value("country", ""),
                body.value("basicSalary", 0.0),
                body.value("bonus", 0.0)
            );
            
            // Check if exists
            std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
            for (const auto& line : lines) {
                Employee emp = Employee::fromCSV(line);
                if (emp.getEmpId() == newEmp.getEmpId()) {
                    res.status = 400;
                    res.set_content(R"({"error":"Employee ID already exists"})", "application/json");
                    return;
                }
            }

            FileManager::appendLine("data/employees.txt", newEmp.toCSV());
            res.status = 201;
            res.set_content(employeeToJson(newEmp).dump(), "application/json");
        } catch (...) {
            res.status = 400;
            res.set_content(R"({"error":"Bad Request"})", "application/json");
        }
    });

    // PUT /api/employees/:id
    svr.Put(R"(/api/employees/([^/]+))", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        try {
            std::string id = req.matches[1];
            auto body = json::parse(req.body);
            
            std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
            bool found = false;
            std::vector<std::string> newLines;
            json updatedEmpJson;
            
            for (const auto& line : lines) {
                Employee emp = Employee::fromCSV(line);
                if (emp.getEmpId() == id) {
                    found = true;
                    if (body.contains("name")) emp.setName(body["name"]);
                    if (body.contains("department")) emp.setDepartment(body["department"]);
                    if (body.contains("country")) emp.setCountry(body["country"]);
                    if (body.contains("basicSalary")) emp.setBasicSalary(body["basicSalary"]);
                    if (body.contains("bonus")) emp.setBonus(body["bonus"]);
                    if (body.contains("role")) emp.setRole(body["role"]);
                    if (body.contains("password")) emp.setPassword(body["password"]);
                    
                    newLines.push_back(emp.toCSV());
                    updatedEmpJson = employeeToJson(emp);
                } else {
                    newLines.push_back(line);
                }
            }
            
            if (found) {
                FileManager::writeLines("data/employees.txt", newLines);
                res.status = 200;
                res.set_content(updatedEmpJson.dump(), "application/json");
            } else {
                res.status = 404;
                res.set_content(R"({"error":"Not found"})", "application/json");
            }
        } catch (...) {
            res.status = 400;
            res.set_content(R"({"error":"Bad Request"})", "application/json");
        }
    });

    // DELETE /api/employees/:id
    svr.Delete(R"(/api/employees/([^/]+))", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        std::string id = req.matches[1];
        std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
        bool found = false;
        std::vector<std::string> newLines;
        
        for (const auto& line : lines) {
            Employee emp = Employee::fromCSV(line);
            if (emp.getEmpId() == id) {
                found = true;
            } else {
                newLines.push_back(line);
            }
        }
        
        if (found) {
            FileManager::writeLines("data/employees.txt", newLines);
            res.status = 200;
            res.set_content(R"({"success":true})", "application/json");
        } else {
            res.status = 404;
            res.set_content(R"({"error":"Not found"})", "application/json");
        }
    });

    // POST /api/attendance/mark
    svr.Post("/api/attendance/mark", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        try {
            auto body = json::parse(req.body);
            std::string id = body["empId"];
            
            PayrollEngine payroll;
            payroll.getAttendanceManager().markAttendance(id);
            int newDays = payroll.getAttendanceManager().getDaysPresent(id);
            
            json resp = { {"daysPresent", newDays} };
            res.status = 200;
            res.set_content(resp.dump(), "application/json");
        } catch (...) {
            res.status = 400;
            res.set_content(R"({"error":"Bad Request"})", "application/json");
        }
    });

    // GET /api/payroll/history
    svr.Get("/api/payroll/history", [&set_cors](const httplib::Request&, httplib::Response& res) {
        set_cors(res);
        json arr = json::array();
        std::vector<std::string> lines = FileManager::readLines("data/payroll_history.txt");
        for (const auto& line : lines) {
            std::vector<std::string> parts = FileManager::split(line, '|');
            if (parts.size() >= 7) {
                arr.push_back({
                    {"empId", parts[0]},
                    {"month", parts[1]},
                    {"basic", std::stod(parts[2])},
                    {"bonus", std::stod(parts[3])},
                    {"tax", std::stod(parts[4])},
                    {"deductions", std::stod(parts[5])},
                    {"netSalary", std::stod(parts[6])}
                });
            }
        }
        res.set_content(arr.dump(), "application/json");
    });

    // GET /api/payroll/summary/:id
    svr.Get(R"(/api/payroll/summary/([^/]+))", [&set_cors](const httplib::Request& req, httplib::Response& res) {
        set_cors(res);
        std::string id = req.matches[1];
        std::string currency = req.has_param("currency") ? req.get_param_value("currency") : "INR";
        
        std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
        Employee targetEmp;
        bool found = false;
        for (const auto& line : lines) {
            targetEmp = Employee::fromCSV(line);
            if (targetEmp.getEmpId() == id) {
                found = true;
                break;
            }
        }
        
        if (!found) {
            res.status = 404;
            res.set_content(R"({"error":"Not found"})", "application/json");
            return;
        }

        // Just build a summary JSON instead of relying heavily on PayrollEngine to output files.
        // For simplicity we mock the tax strategy calculation as it requires printing / writing to files.
        // In a real integration, PayrollEngine would be refactored to return data, not print it.
        double basic = targetEmp.getBasicSalary();
        double bonus = targetEmp.getBonus();
        double gross = basic + bonus;
        double tax = gross * 0.10; // Dummy 10% tax for summary
        double net = gross - tax;

        // Apply simple conversion logic (assuming 1 INR = 0.012 USD, 0.01 GBP)
        double rate = 1.0;
        if (currency == "USD") rate = 0.012;
        else if (currency == "GBP") rate = 0.01;
        else if (currency == "EUR") rate = 0.011;

        json summary = {
            {"empId", targetEmp.getEmpId()},
            {"name", targetEmp.getName()},
            {"department", targetEmp.getDepartment()},
            {"month", "MAY_2026"},
            {"currency", currency},
            {"basic", basic * rate},
            {"bonus", bonus * rate},
            {"gross", gross * rate},
            {"tax", tax * rate},
            {"netSalary", net * rate}
        };

        res.set_content(summary.dump(), "application/json");
    });

    // GET /api/analytics/overview
    svr.Get("/api/analytics/overview", [&set_cors](const httplib::Request&, httplib::Response& res) {
        set_cors(res);
        
        json employeesArr = json::array();
        std::vector<std::string> lines = FileManager::readLines("data/employees.txt");
        for (const auto& line : lines) {
            employeesArr.push_back(employeeToJson(Employee::fromCSV(line)));
        }

        json historyArr = json::array();
        std::vector<std::string> histLines = FileManager::readLines("data/payroll_history.txt");
        for (const auto& line : histLines) {
            std::vector<std::string> parts = FileManager::split(line, '|');
            if (parts.size() >= 7) {
                historyArr.push_back({
                    {"empId", parts[0]},
                    {"month", parts[1]},
                    {"netSalary", std::stod(parts[6])}
                });
            }
        }

        json overview = {
            {"totalEmployees", employeesArr.size()},
            {"currentPeriod", "MAY_2026"},
            {"payrollHistory", historyArr},
            {"employees", employeesArr}
        };

        res.set_content(overview.dump(), "application/json");
    });

    std::cout << "Starting API Server on http://localhost:" << port << " ...\n";
    std::cout << "Press Ctrl+C to stop.\n";
    svr.listen("0.0.0.0", port);
}
