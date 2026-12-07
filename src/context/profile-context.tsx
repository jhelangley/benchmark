import { createContext, ReactNode, useContext, useState } from "react";

type ProfileChanges = {
    name?: string;
    avatarUri?: string | null;
}

type ProfileValue = {
    name: string;
    avatarUri: string | null;
    updateProfile: (changes: ProfileChanges) => void
}

type Props = {
    children: ReactNode;
}

const ProfileContext = createContext<ProfileValue | null>(null)

export function ProfileProvider({ children }: Props) {
    const [name, setName] = useState("Your Name")
    const [avatarUri, setAvatarUri] = useState<string | null>(null)

    function updateProfile({name, avatarUri}: ProfileChanges) {
        if (name !== undefined) {
            setName(name)
        }
        if (avatarUri !== undefined) {
            setAvatarUri(avatarUri)
        }
    }

    return (
        <ProfileContext.Provider value={{ name, avatarUri, updateProfile}}>
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile() {
    const value = useContext(ProfileContext)
    if (!value) throw new Error("useProfile must be used inside ProfileProvider")
    return value;
}