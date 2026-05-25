#ifndef CONSOLE_UI_H
#define CONSOLE_UI_H

#include <string>
#include <vector>

class ConsoleUI {
public:
    static void printHeader(const std::string& title);
    static void printMenu(const std::vector<std::string>& options);
    static void printSuccess(const std::string& message);
    static void printError(const std::string& message);
    static void printWarning(const std::string& message);
    static void clearScreen();
    static void pause();
};

#endif // CONSOLE_UI_H
