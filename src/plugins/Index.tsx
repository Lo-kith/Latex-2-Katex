import { processLatex } from "./processLatex";

export const Index = () => {
  const result = processLatex("\\begin{equation}x^2\\end{equation}");

  console.log(result);

  return (
    <div>
      KaTeX Plugin Loaded
    </div>
  );
};
