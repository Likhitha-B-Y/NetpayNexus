g++ -std=c++17 -Wall -I./include main.cpp src/models/Employee.cpp src/core/TaxStrategy.cpp src/core/CurrencyConverter.cpp src/core/AttendanceManager.cpp src/core/PayrollEngine.cpp src/auth/AuthManager.cpp src/admin/AdminAnalytics.cpp src/utils/ConsoleUI.cpp src/utils/FileManager.cpp src/utils/ReportGenerator.cpp src/api/ApiServer.cpp -o NetPayNexus.exe -lws2_32
if ($?) {
    Write-Host "Build Successful! Run .\NetPayNexus.exe to start." -ForegroundColor Green
} else {
    Write-Host "Build Failed." -ForegroundColor Red
}
