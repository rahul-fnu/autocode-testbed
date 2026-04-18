import argparse


def greet(name: str, shout: bool = False) -> str:
    greeting = f"Hello, {name}!"
    if shout:
        greeting = greeting.upper()
    return greeting


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Greet someone.")
    parser.add_argument("--name", default="world", help="Name to greet")
    parser.add_argument("--shout", action="store_true", help="Uppercase the greeting")
    args = parser.parse_args()
    print(greet(args.name, args.shout))
