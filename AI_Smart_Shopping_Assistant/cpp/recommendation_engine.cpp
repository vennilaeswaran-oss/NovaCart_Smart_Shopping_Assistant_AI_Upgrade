/*
  NovaCart - C++ recommendation score example
  This is a small standalone C++ component included to demonstrate
  how a simple recommendation score can be calculated.

  The browser application uses equivalent JavaScript filtering and sorting.
  This C++ file is intentionally separate: a browser cannot run a .cpp file
  directly without compiling it to WebAssembly or connecting a backend.
*/

#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

struct Product {
    string name;
    int price;
    double rating;
};

double recommendationScore(const Product& product, int budget) {
    if (product.price > budget) return -1.0;
    // Give a higher score to well-rated products while gently favouring value.
    double valueScore = 100.0 - (static_cast<double>(product.price) / budget) * 30.0;
    return product.rating * 15.0 + valueScore;
}

int main() {
    vector<Product> products = {
        {"SonicFlow Wireless Headphones", 2499, 4.8},
        {"AeroLite Study Laptop Stand", 899, 4.6},
        {"Pulse Mini Bluetooth Speaker", 1799, 4.7},
        {"HydraSteel Water Bottle", 699, 4.4}
    };

    int budget;
    cout << "Enter your maximum budget (INR): ";
    if (!(cin >> budget) || budget <= 0) {
        cout << "Please enter a valid budget.\\n";
        return 1;
    }

    sort(products.begin(), products.end(), [budget](const Product& a, const Product& b) {
        return recommendationScore(a, budget) > recommendationScore(b, budget);
    });

    cout << "\\nRecommended products:\\n";
    for (const Product& product : products) {
        if (product.price <= budget) {
            cout << "- " << product.name
                 << " | Rs. " << product.price
                 << " | Rating: " << product.rating << "/5\\n";
        }
    }
    return 0;
}
