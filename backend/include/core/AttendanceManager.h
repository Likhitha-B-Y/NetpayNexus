#ifndef ATTENDANCE_MANAGER_H
#define ATTENDANCE_MANAGER_H

#include <string>
#include <map>

class AttendanceManager {
private:
    std::string attendanceFile;
    // Map of EmpId to Days Present
    std::map<std::string, int> attendanceData;

    void loadAttendance();
    void saveAttendance();

public:
    AttendanceManager(const std::string& filename);

    void markAttendance(const std::string& empId);
    int getDaysPresent(const std::string& empId) const;
    double calculateAttendancePercentage(const std::string& empId, int totalWorkingDays) const;
    double calculateDeduction(const std::string& empId, double basicSalary, int totalWorkingDays) const;
};

#endif // ATTENDANCE_MANAGER_H
