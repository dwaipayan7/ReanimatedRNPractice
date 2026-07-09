import { StyleSheet, Text, View } from 'react-native'
import React, { createContext, useContext, useState } from 'react'

interface UserType {
    name: string;
    email: string
}


interface AuthContextType {
    user: UserType | null;
    login: () => void;
    logout: () => void;
}


export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const [user, setUser] = useState<UserType | null>(null);

    const login = () => setUser({ name: "Dwaipayan", email: "123@gmail.com" });
    const logout = () => setUser(null)

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
export default AuthProvider


const styles = StyleSheet.create({})