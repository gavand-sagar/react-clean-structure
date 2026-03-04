import { createContext } from "react";
type GlobalContextType = {
    value?: number,
    username?: string,
    email?: string
}
export const GlobalContext = createContext<GlobalContextType | null>(null)