import { createContext, ReactNode, useContext, useState } from "react";

type Location = {
    latitude: number;
    longitude: number;
}

type SearchValue = {
    features: any[];
    setFeatures: (features: any[]) => void;
    nearbyFeatures: any[];
    setNearbyFeatures: (features: any[]) => void;
    userLocation: Location | null;
    setUserLocation: (location: Location | null) => void;
    searchLocation: Location | null;
    setSearchLocation: (location: Location | null) => void;
    time: Date;
    setTime: (time: Date) => void;
}

type ProviderProps = {
    children: ReactNode;
}

const SearchContext = createContext<SearchValue | null>(null)

export function SearchProvider({ children }: ProviderProps) {
    const [features, setFeatures] = useState<any[]>([])
    const [nearbyFeatures, setNearbyFeatures] = useState<any[]>([])
    const [userLocation, setUserLocation] = useState<Location | null>(null)
    const [searchLocation, setSearchLocation] = useState<Location | null>(null)
    const [time, setTime] = useState(new Date())

    return (
        <SearchContext.Provider value={{
            features, setFeatures,
            nearbyFeatures, setNearbyFeatures,
            userLocation, setUserLocation,
            searchLocation, setSearchLocation,
            time, setTime
        }}>
            {children}
        </SearchContext.Provider>
    )
}

export function useSearch() {
    const value = useContext(SearchContext)
    if (!value) throw new Error("useSearch must be used inside SearchProvider")
    return value;
}