import { createContext, useContext, useState, type ReactNode } from "react";

type AuthValue = {
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
};

type Props = {
  children: ReactNode;
};

// create the context for user sign-in
const AuthContext = createContext<AuthValue | null>(null);

// create the auth context provider to allow all the children access to the context
export function AuthProvider({ children }: Props) {
  const [signedIn, setSignedIn] = useState(false);

  return (
    <AuthContext.Provider
      value={{
        signedIn,
        signIn: () => setSignedIn(true),
        signOut: () => setSignedIn(false),
      }}
    >
        {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
    const value = useContext(AuthContext)
    if (!value) {
        throw new Error("useAuth must be used inside <AuthProvider>")
    }
    return value;
}

