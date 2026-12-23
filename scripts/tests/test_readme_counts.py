from types import ModuleType


def test_render_updates_both_counts(counts: ModuleType) -> None:
    text = "![tests](https://img.shields.io/badge/tests-1%20pytest%20%C2%B7%202%20vitest-green)\n"
    text += "Every PR runs 1 pytest and 2 Vitest tests.\n"
    out = counts.render(text, 512, 143)
    assert "tests-512%20pytest%20%C2%B7%20143%20vitest" in out
    assert "512 pytest and 143 Vitest tests" in out


def test_vitest_count_finds_the_desk_tests(counts: ModuleType) -> None:
    assert counts.vitest_count() > 0


def test_readme_counts_are_current(counts: ModuleType) -> None:
    text = counts.README.read_text(encoding="utf-8")
    assert counts.render(text, counts.pytest_count(), counts.vitest_count()) == text, (
        "README.md test counts are out of date: run uv run python scripts/readme-counts.py --write"
    )
