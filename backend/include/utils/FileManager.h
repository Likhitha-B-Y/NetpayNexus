#ifndef FILE_MANAGER_H
#define FILE_MANAGER_H

#include <string>
#include <vector>

class FileManager {
public:
    // Read all lines from a file
    static std::vector<std::string> readLines(const std::string& filename);
    
    // Write lines to a file (overwrite)
    static bool writeLines(const std::string& filename, const std::vector<std::string>& lines);
    
    // Append a single line to a file
    static bool appendLine(const std::string& filename, const std::string& line);
    
    // Split a string by a delimiter
    static std::vector<std::string> split(const std::string& str, char delimiter);
};

#endif // FILE_MANAGER_H
