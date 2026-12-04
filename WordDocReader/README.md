# WordDocReader

WordDocReader extracts text marked with Word's text-highlight tool from `.docx` files. It reads body paragraphs and tables, including nested tables, and combines adjacent highlighted runs into one phrase.

## Setup

Use Python 3.10 or newer:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Usage

Print highlighted phrases to the terminal:

```powershell
.\.venv\Scripts\python.exe word_doc_reader.py "path\to\document.docx"
```

Save them to a UTF-8 text file instead:

```powershell
.\.venv\Scripts\python.exe word_doc_reader.py "path\to\document.docx" --output highlights.txt
```

Each extracted phrase is written on its own line. The input document is never modified. Legacy `.doc` files are not supported; save them as `.docx` in Microsoft Word first.

## Tests

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests
```