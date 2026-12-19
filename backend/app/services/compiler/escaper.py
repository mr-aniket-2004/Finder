"""Input escaping helpers for sandboxed LaTeX (Tectonic) and Typst compilation."""

_LATEX_ESCAPES = {
    "\\": r"\textbackslash{}",
    "&": r"\&",
    "%": r"\%",
    "$": r"\$",
    "#": r"\#",
    "_": r"\_",
    "{": r"\{",
    "}": r"\}",
    "~": r"\textasciitilde{}",
    "^": r"\textasciicircum{}",
}

_TYPST_ESCAPES = {
    "\\": "\\\\",
    "#": r"\#",
    "$": r"\$",
    "@": r"\@",
    "*": r"\*",
    "_": r"\_",
    "`": r"\`",
    "<": r"\<",
    ">": r"\>",
}


def escape_for_engine(text: str, engine: str = "typst") -> str:
    """Escape untrusted user text for the selected typesetting engine."""
    mapping = _LATEX_ESCAPES if engine.lower() == "tectonic" else _TYPST_ESCAPES
    return "".join(mapping.get(ch, ch) for ch in text)
