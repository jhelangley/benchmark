import { createContext, ReactNode, useContext, useEffect, useState } from "react";

type SavedValue = {
    saved: any[];
    isSaved: (id: string) => boolean;
    toggleSaved: (bench: any) => void;
}

type ProviderProps = {
    children: ReactNode;
}

const SavedContext = createContext<SavedValue | null>(null)

const idOf = (bench: any) => bench.properties["@id"]

export function SavedProvider({ children }: ProviderProps) {
    const [saved, setSaved] = useState<any[]>([])

    function isSaved(id: string) {
        return saved.some((b) => idOf(b) === id)
    }

    function toggleSaved(bench: any) {
        setSaved((prev) => prev.some((b) => idOf(b) === idOf(bench))
            ? prev.filter((b) => idOf(b) !== idOf(bench))
                : [...prev, bench], 
        )
    }

    return (
        <SavedContext.Provider value={{saved, isSaved, toggleSaved}}>
            {children}
        </SavedContext.Provider>
    )
}

export function useSaved() {
    const value = useContext(SavedContext)
    if (!value) throw new Error("useSaved must be used inside SavedProvider")
    return value;
}