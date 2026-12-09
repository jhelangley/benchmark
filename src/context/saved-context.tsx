import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { reverseGeocode } from "@/services/geocoding";

type SavedValue = {
    saved: any[];
    isSaved: (id: string) => boolean;
    toggleSaved: (bench: any) => void;
    renameSaved: (id: string, name: string) => void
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

    function renameSaved(id: string, name: string) {
        const trimmed = name.trim()
        setSaved((prev) => prev.map((b) => idOf(b) === id ? { ...b, customName: trimmed || null} : b))
    }

    function toggleSaved(bench: any) {
        const id = idOf(bench)
        if (isSaved(id)) {
            setSaved((prev) => prev.filter((b) => idOf(b) !== id))
            return;
        }
        setSaved((prev) => [...prev, { ...bench, address: null}])

        const [lon, lat] = bench.geometry.coordinates;
        reverseGeocode(lat, lon).then((address) => setSaved((prev) => 
            prev.map((b) => (idOf(b) === id ? { ...b, address } : b )),
            ),
        )
        . catch(() => {})
}

    return (
        <SavedContext.Provider value={{saved, isSaved, toggleSaved, renameSaved}}>
            {children}
        </SavedContext.Provider>
    )
}

export function useSaved() {
    const value = useContext(SavedContext)
    if (!value) throw new Error("useSaved must be used inside SavedProvider")
    return value;
}