import * as React from 'react'
import {authClient} from "@/lib/auth-client.ts";

export interface AuthContext {
    isAuthenticated: boolean
}

const AuthContext = React.createContext<AuthContext | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const session = authClient.useSession();

    if (session?.isPending) {
        return <div>Loading...</div>;
    }

    const isAuthenticated = !!session?.data?.session;

    return (
        <AuthContext.Provider value={{ isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = React.useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}