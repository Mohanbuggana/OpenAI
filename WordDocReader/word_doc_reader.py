from __future__ import annotations

import argparse
from pathlib import Path
from typing import Any, Iterator
from zipfile import BadZipFile

from docx import Document
from docx.document import Document as DocumentObject
from docx.opc.exceptions import PackageNotFoundError
from docx.table import Table
from docx.text.paragraph import Paragraph
from lxml.etree import XMLSyntaxError


def _iter_paragraphs(container: Any) -> Iterator[Paragraph]:
    for block in container.iter_inner_content():
        if isinstance(block, Paragraph):
            yield block
        elif isinstance(block, Table):
            for row in block.rows:
                for cell in row.cells:
                    yield from _iter_paragraphs(cell)


def extract_highlights(document_path: str | Path) -> list[str]:
    """Return highlighted phrases in document order."""
    document = Document(str(document_path))
    highlights: list[str] = []

    for paragraph in _iter_paragraphs(document):
        phrase_runs: list[str] = []
        for run in paragraph.runs:
            if run.font.highlight_color is not None:
                phrase_runs.append(run.text)
            elif phrase_runs:
                phrase = "".join(phrase_runs).strip()
                if phrase:
                    highlights.append(phrase)
                phrase_runs.clear()

        if phrase_runs:
            phrase = "".join(phrase_runs).strip()
            if phrase:
                highlights.append(phrase)

    return highlights


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="WordDocReader",
        description="Extract highlighted text from a .docx Word document.",
    )
    parser.add_argument("document", type=Path, help="Path to the .docx document")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        help="Write the extracted phrases to this UTF-8 text file",
    )
    args = parser.parse_args()

    if not args.document.is_file():
        parser.error(f"document not found: {args.document}")
    if args.document.suffix.lower() != ".docx":
        parser.error("only .docx files are supported")
    if args.output and args.output.resolve() == args.document.resolve():
        parser.error("output file must not be the input document")

    try:
        highlights = extract_highlights(args.document)
    except (BadZipFile, OSError, PackageNotFoundError, ValueError, XMLSyntaxError) as exc:
        parser.exit(2, f"WordDocReader: could not read document: {exc}\n")

    text = "\n".join(highlights)
    if args.output:
        try:
            args.output.write_text(text + ("\n" if text else ""), encoding="utf-8")
        except OSError as exc:
            parser.exit(2, f"WordDocReader: could not write output: {exc}\n")
    elif highlights:
        print(text)
    else:
        print("No highlighted text found.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())