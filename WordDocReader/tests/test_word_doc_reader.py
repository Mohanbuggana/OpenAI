import tempfile
import unittest
from pathlib import Path

from docx import Document
from docx.enum.text import WD_COLOR_INDEX

from word_doc_reader import extract_highlights


class ExtractHighlightsTests(unittest.TestCase):
    def test_extracts_adjacent_runs_and_table_highlights_in_order(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            document_path = Path(directory) / "sample.docx"
            document = Document()

            paragraph = document.add_paragraph()
            paragraph.add_run("Highlighted ").font.highlight_color = WD_COLOR_INDEX.YELLOW
            paragraph.add_run("phrase").font.highlight_color = WD_COLOR_INDEX.YELLOW
            paragraph.add_run(" normal text ")
            paragraph.add_run("Second phrase").font.highlight_color = WD_COLOR_INDEX.GREEN

            cell = document.add_table(rows=1, cols=1).cell(0, 0)
            cell.paragraphs[0].add_run("Table highlight").font.highlight_color = (
                WD_COLOR_INDEX.TURQUOISE
            )
            nested_cell = cell.add_table(rows=1, cols=1).cell(0, 0)
            nested_cell.paragraphs[0].add_run("Nested highlight").font.highlight_color = (
                WD_COLOR_INDEX.PINK
            )
            document.save(document_path)

            self.assertEqual(
                extract_highlights(document_path),
                ["Highlighted phrase", "Second phrase", "Table highlight", "Nested highlight"],
            )


if __name__ == "__main__":
    unittest.main()