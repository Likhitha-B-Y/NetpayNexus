#include "../../include/utils/FileManager.h"
#include <fstream>
#include <sstream>

using namespace std;

vector<string> FileManager::readLines(const string& filename) {
    vector<string> lines;
    ifstream file(filename);
    if (file.is_open()) {
        string line;
        while (getline(file, line)) {
            if (!line.empty()) {
                lines.push_back(line);
            }
        }
        file.close();
    }
    return lines;
}

bool FileManager::writeLines(const string& filename, const vector<string>& lines) {
    ofstream file(filename);
    if (file.is_open()) {
        for (const auto& line : lines) {
            file << line << "\n";
        }
        file.close();
        return true;
    }
    return false;
}

bool FileManager::appendLine(const string& filename, const string& line) {
    ofstream file(filename, ios::app);
    if (file.is_open()) {
        file << line << "\n";
        file.close();
        return true;
    }
    return false;
}

vector<string> FileManager::split(const string& str, char delimiter) {
    vector<string> tokens;
    string token;
    istringstream tokenStream(str);
    while (getline(tokenStream, token, delimiter)) {
        tokens.push_back(token);
    }
    return tokens;
}
