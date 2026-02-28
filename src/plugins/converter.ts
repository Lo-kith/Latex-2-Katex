import { SAFE_REPLACEMENTS } from "./constants";

export function convertLatexToKatex(latex:string):string{
    let output=latex;

    Object.entries(SAFE_REPLACEMENTS).forEach(([from,to])=>{
        output=output.split(from).join(to);
    });

    if(output.includes("\\[")){
        output=output.replace(/\$\$/g,"\\]");
    }
    return output;
}