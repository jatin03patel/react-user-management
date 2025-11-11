
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User } from './types';
import LoginComponent from './components/Login';
import RegisterComponent from './components/Register';
import AccountComponent from './components/Account';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const loggedInUserEmail = localStorage.getItem('loggedInUser');
            if (loggedInUserEmail) {
                const usersJSON = localStorage.getItem('users');
                const users: User[] = usersJSON ? JSON.parse(usersJSON) : [];
                const user = users.find(u => u.email === loggedInUserEmail);
                if (user) {
                    const { password, ...userWithoutPassword } = user;
                    setCurrentUser(userWithoutPassword);
                }
            }
        } catch (error) {
            console.error("Failed to parse user data from localStorage", error);
        }
        setLoading(false);
    }, []);

    const handleLogin = (user: User) => {
        const { password, ...userWithoutPassword } = user;
        setCurrentUser(userWithoutPassword);
        localStorage.setItem('loggedInUser', user.email);
    };

    const handleLogout = () => {
        setCurrentUser(null);
        localStorage.removeItem('loggedInUser');
    };

    const handleUpdate = (updatedUser: User) => {
        setCurrentUser(updatedUser);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="text-xl font-semibold text-gray-700">Loading...</div>
            </div>
        );
    }

    return (
        <HashRouter>
            <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 font-sans">
                <Routes>
                    <Route
                        path="/"
                        element={
                            currentUser ? <Navigate to="/account" /> : <LoginComponent onLogin={handleLogin} />
                        }
                    />
                    <Route
                        path="/register"
                        element={
                           currentUser ? <Navigate to="/account" /> : <RegisterComponent />
                        }
                    />
                    <Route
                        path="/account"
                        element={
                            currentUser ? (
                                <AccountComponent user={currentUser} onLogout={handleLogout} onUpdate={handleUpdate} />
                            ) : (
                                <Navigate to="/" />
                            )
                        }
                    />
                </Routes>
            </div>
        </HashRouter>
    );
};

export default App;
