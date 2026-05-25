#include "../../include/core/AttendanceManager.h"
#include "../../include/utils/FileManager.h"

using namespace std;

AttendanceManager::AttendanceManager(const string& filename) : attendanceFile(filename) {
    loadAttendance();
}

void AttendanceManager::loadAttendance() {
    vector<string> lines = FileManager::readLines(attendanceFile);
    for (const auto& line : lines) {
        vector<string> parts = FileManager::split(line, '|');
        if (parts.size() >= 2) {
            attendanceData[parts[0]] = stoi(parts[1]);
        }
    }
}

void AttendanceManager::saveAttendance() {
    vector<string> lines;
    for (const auto& pair : attendanceData) {
        lines.push_back(pair.first + "|" + to_string(pair.second));
    }
    FileManager::writeLines(attendanceFile, lines);
}

void AttendanceManager::markAttendance(const string& empId) {
    attendanceData[empId]++;
    saveAttendance();
}

int AttendanceManager::getDaysPresent(const string& empId) const {
    auto it = attendanceData.find(empId);
    if (it != attendanceData.end()) {
        return it->second;
    }
    return 0;
}

double AttendanceManager::calculateAttendancePercentage(const string& empId, int totalWorkingDays) const {
    int present = getDaysPresent(empId);
    if (totalWorkingDays == 0) return 0.0;
    return (static_cast<double>(present) / totalWorkingDays) * 100.0;
}

double AttendanceManager::calculateDeduction(const string& empId, double basicSalary, int totalWorkingDays) const {
    int present = getDaysPresent(empId);
    int absent = totalWorkingDays - present;
    if (absent <= 0) return 0.0; // No deduction if full attendance

    double perDaySalary = basicSalary / totalWorkingDays;
    return absent * perDaySalary;
}
