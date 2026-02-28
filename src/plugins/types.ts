export interface ValidationResult{
    valid:boolean;
    errors:string[];
    warning:string[];
    convertedLatex?:string;
}