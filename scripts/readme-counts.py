"""Keeps the test counts in README.md in step with the repo. Standard library and pytest only.

uv run python scripts/readme-counts.py          # fails if README.md is out of date
uv run python scripts/readme-counts.py --write  # updates README.md
"""

import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
README = ROOT / "README.md"
DESK = ROOT / "apps" / "desk" / "src"
# Each it( or test( call at the start of a line, as Vitest lists them.
VITEST = re.compile(r"^\s*(?:it|test)(?:\.each\([^)]*\))?\(", re.M)


def pytest_count() -> int:
    out = subprocess.run(  # noqa: S603
        [
            sys.executable,
            "-m",
            "pytest",
            "--collect-only",
            "-q",
            "--no-cov",
            "-p",
            "no:cacheprovider",
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    found = re.search(r"^(\d+) tests? collected", out, re.M)
    if not found:
        sys.exit(f"Couldn't read pytest's count from its output:\n{out[-500:]}")
    return int(found.group(1))


def vitest_count() -> int:
    files = [*DESK.rglob("*.test.ts"), *DESK.rglob("*.test.tsx")]
    return sum(len(VITEST.findall(f.read_text(encoding="utf-8"))) for f in files)


def render(text: str, py: int, web: int) -> str:
    subs = [
        (
            r"tests-\d+%20pytest%20%C2%B7%20\d+%20vitest",
            f"tests-{py}%20pytest%20%C2%B7%20{web}%20vitest",
        ),
        (r"\b\d+ pytest and \d+ Vitest tests", f"{py} pytest and {web} Vitest tests"),
    ]
    for pattern, repl in subs:
        text = re.sub(pattern, repl, text)
    return text


def main() -> None:
    py, web = pytest_count(), vitest_count()
    old = README.read_text(encoding="utf-8")
    new = render(old, py, web)
    if "--write" in sys.argv:
        README.write_text(new, encoding="utf-8")
        print(f"README.md: {py} pytest, {web} vitest")
        return
    if new != old:
        sys.exit(
            f"README.md counts are out of date ({py} pytest, {web} vitest): "
            "run uv run python scripts/readme-counts.py --write"
        )
    print(f"README.md counts match ({py} pytest, {web} vitest)")


if __name__ == "__main__":
    main()
