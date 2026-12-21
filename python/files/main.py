"""Starter Python script for Mono Studio."""


def greet(name: str) -> str:
    return f"Hello, {name}! Welcome to Python in Mono Studio."


def main() -> None:
    print(greet("Developer"))
    numbers = [1, 2, 3, 4, 5]
    squares = [n * n for n in numbers]
    print("Squares:", squares)


if __name__ == "__main__":
    main()
