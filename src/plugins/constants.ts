export const UNSUPPORTED_COMMANDS=[
    "\\newcommand",
    "\\renewcommand",
    "\\def",
    "\\usepackage",
    "\\include",
    "\\input",
    "\\write",
    "\\loop",
    "\\repeat",
    "\\csname"
];

export const UNSUPPORTED_ENVIRONMENTS=[
    "align","equation","eqnarray","gather"
];

export const SAFE_REPLACEMENTS:Record<string,string>={
    "\\begin{equation}":"\\[",
    "\\end{equation}":"\\]",
    "$$":"\\["
}