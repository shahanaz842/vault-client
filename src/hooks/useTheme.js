import { use } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export function useTheme(){
    return use(ThemeContext)
}