import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "scripts"))

from hello import greet


def test_greet_default():
    assert greet("world") == "Hello, world!"


def test_greet_name():
    assert greet("Alice") == "Hello, Alice!"


def test_greet_shout():
    assert greet("Alice", shout=True) == "HELLO, ALICE!"


def test_greet_default_no_shout():
    assert greet("world", shout=False) == "Hello, world!"


if __name__ == "__main__":
    test_greet_default()
    test_greet_name()
    test_greet_shout()
    test_greet_default_no_shout()
    print("All Python tests passed")
