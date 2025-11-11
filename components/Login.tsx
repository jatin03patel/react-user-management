
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../types';

interface LoginProps {
    onLogin: (user: User) => void;
}

const LoginComponent: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Email and password are required.');
            return;
        }
        
        try {
            const usersJSON = localStorage.getItem('users');
            if (!usersJSON) {
                setError('User not found. Please register.');
                return;
            }

            const users: User[] = JSON.parse(usersJSON);
            const user = users.find(u => u.email === email);

            if (!user) {
                setError('User not found. Please check your email or register.');
                return;
            }

            if (user.password !== password) {
                setError('Invalid password.');
                return;
            }

            onLogin(user);
            navigate('/account');

        } catch (err) {
            setError('Failed to login. Please try again.');
            console.error(err);
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back!</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <p className="text-red-600 text-center bg-red-100 p-3 rounded-lg text-sm">{error}</p>}
                <div>
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="you@example.com"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="••••••••"
                    />
                </div>
                <button type="submit" className="w-full py-3 text-white bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200">
                    Log In
                </button>
            </form>
            <p className="text-sm text-center text-gray-600">
                Don't have an account? <Link to="/register" className="font-medium text-blue-600 hover:underline">Register</Link>
            </p>
        </div>
    );
};

export default LoginComponent;
