import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";


// Custom hook
export function useUsername(): string {
    const data = useContext(GlobalContext)
    try {
        if (data) {
            return data.username ?? ''
        }
        else return ''
    } catch {
        throw Error("Context")
    }
}