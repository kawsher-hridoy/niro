"""Check relative links and images across the Markdown files published by Git."""

import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
LINK = re.compile(r"""(?:\]\(|(?:src|href)=["'])([^\s)"']+)""")


def main() -> None:
    # An ignored local file must not make a broken GitHub link look valid.
    names = (
        subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT)
        .decode()
        .split("\0")
    )
    files = {ROOT / name for name in names if name}
    published = files | {parent for file in files for parent in file.parents}
    pages = sorted(file for file in files if file.suffix.lower() == ".md")
    errors = []
    for page in pages:
        name = page.relative_to(ROOT)
        if not page.is_file():
            errors.append(f"{name}: missing document")
            continue
        for number, line in enumerate(page.read_text(encoding="utf-8").splitlines(), 1):
            for target in LINK.findall(line):
                url = urlsplit(target)
                if url.scheme or url.netloc or not url.path:
                    continue
                path = (page.parent / unquote(url.path)).resolve()
                if (
                    not path.is_relative_to(ROOT)
                    or path not in published
                    or not path.exists()
                ):
                    errors.append(f"{name}:{number}: missing {target}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked local links in {len(pages)} documents.")


if __name__ == "__main__":
    main()
