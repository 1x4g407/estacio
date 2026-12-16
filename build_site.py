#!/usr/bin/env python3
"""Sincroniza docs/ a partir de local/ (site de estudos, uso pessoal).

Python 3 puro, sem dependências. Repositório privado: docs/ é apenas uma
cópia organizada do site; o GitHub Pages não é ativado.
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SKIP = {"server.py", "run-local.bat", "README.md"}


def main() -> None:
    src, dst = ROOT / "local", ROOT / "docs"
    for item in src.iterdir():
        if item.name in SKIP:
            continue
        target = dst / item.name
        if item.is_dir():
            shutil.copytree(item, target, dirs_exist_ok=True)
        else:
            shutil.copy2(item, target)
    print("docs/ sincronizado a partir de local/")


if __name__ == "__main__":
    main()
