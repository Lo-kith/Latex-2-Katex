import type { ValidationResult } from "./types";
import { convertLatexToKatex } from "./converter";
import { validateLatex } from "./validator";


export function processLatex(inputLatex:string): ValidationResult{
    const validation=validateLatex(inputLatex);
    console.log(validation);
    if(!validation.valid){
        return {
            valid:false,
            errors:validation.errors,
            warning:validation.warnings
        };
    }

    const converted=convertLatexToKatex(inputLatex);
    return{
        valid:true,
        errors:[],
        warning:validation.warnings,
        convertedLatex:converted
    };
}