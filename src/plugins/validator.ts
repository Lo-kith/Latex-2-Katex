import { UNSUPPORTED_COMMANDS, UNSUPPORTED_ENVIRONMENTS } from "./constants";

export function validateLatex(latex:string){
    const errors:string[]=[];
    const warnings:string[]=[];

    UNSUPPORTED_COMMANDS.forEach(cmd=>{
        if (latex.includes(cmd)){
            errors.push(`Unsupported command detected:${cmd}`);
        }
    });

    UNSUPPORTED_ENVIRONMENTS.forEach(env=>{
        if(latex.includes(`\\begin${env}`)){
            warnings.push(`Enviroment "${env}" is partcally supported i Katex`);
        }
    });

    return{
        valid:errors.length===0,
        errors,warnings
    }
}