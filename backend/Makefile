CXX = g++
CXXFLAGS = -std=c++17 -Wall -I./include

# Find all source files
SRCS = main.cpp \
       src/models/Employee.cpp \
       src/core/TaxStrategy.cpp \
       src/core/CurrencyConverter.cpp \
       src/core/AttendanceManager.cpp \
       src/core/PayrollEngine.cpp \
       src/auth/AuthManager.cpp \
       src/admin/AdminAnalytics.cpp \
       src/utils/ConsoleUI.cpp \
       src/utils/FileManager.cpp \
       src/utils/ReportGenerator.cpp \
       src/api/ApiServer.cpp

# Output binary
TARGET = NetPayNexus

all: $(TARGET)

$(TARGET): $(SRCS)
	$(CXX) $(CXXFLAGS) $(SRCS) -o $(TARGET)

clean:
	rm -f $(TARGET)
