#include <iostream>
#include <vector>

int main() {
    std::cout << "Hello from C++ in Mono Studio!" << std::endl;

    std::vector<int> values = {1, 2, 3, 4, 5};
    int sum = 0;
    for (int v : values) {
        sum += v;
    }

    std::cout << "Sum: " << sum << std::endl;
    return 0;
}
