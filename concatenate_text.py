#!/usr/bin/env python3
"""
Basic Text Concatenation Script

This script demonstrates various ways to concatenate text in Python.
"""


def main():
    # Method 1: Using the + operator
    print("Method 1: Using + operator")
    text1 = "Hello"
    text2 = "World"
    result1 = text1 + " " + text2
    print(f"Result: {result1}")
    print()

    # Method 2: Using join() method
    print("Method 2: Using join() method")
    words = ["Python", "is", "awesome"]
    result2 = " ".join(words)
    print(f"Result: {result2}")
    print()

    # Method 3: Using f-strings (formatted string literals)
    print("Method 3: Using f-strings")
    name = "Alice"
    greeting = "Hello"
    result3 = f"{greeting}, {name}!"
    print(f"Result: {result3}")
    print()

    # Method 4: Using format() method
    print("Method 4: Using format() method")
    result4 = "{} {} {}".format("Text", "concatenation", "example")
    print(f"Result: {result4}")
    print()

    # Method 5: Concatenating multiple strings with +=
    print("Method 5: Using += operator")
    result5 = "This "
    result5 += "is "
    result5 += "concatenated"
    print(f"Result: {result5}")
    print()

    # Interactive example: Get user input and concatenate
    print("Interactive Example:")
    print("-" * 50)
    first_name = input("Enter your first name: ")
    last_name = input("Enter your last name: ")
    full_name = first_name + " " + last_name
    print(f"Your full name is: {full_name}")


if __name__ == "__main__":
    main()
