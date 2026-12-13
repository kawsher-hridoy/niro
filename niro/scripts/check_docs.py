"""Check relative links and image paths in Niro's published entry points."""

import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
PAGES = (
    "README.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "niro/frontend/README.md",
    "niro/backend/README.md",
    "test-reports/README.md",
    "docs/README.md",
    "docs/architecture/overview.md",
    "docs/demo/local-tour.md",
    "docs/dev-setup.md",
    "docs/env-vars.md",
    "docs/mocks.md",
    "docs/testing.md",
)
LINK = re.compile(r'''(?:\]\(|(?:src|href)=["'])([^\s)"']+)''')


def main() -> None:
    errors = []
    for name in PAGES:
        page = ROOT / name
        for number, line in enumerate(page.read_text(encoding="utf-8").splitlines(), 1):
            for target in LINK.findall(line):
                url = urlsplit(target)
                if url.scheme or url.netloc or not url.path:
                    continue
                path = (page.parent / unquote(url.path)).resolve()
                if not path.is_relative_to(ROOT) or not path.exists():
                    errors.append(f"{name}:{number}: missing {target}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked local links in {len(PAGES)} documents.")


if __name__ == "__main__":
    main()
