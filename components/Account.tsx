
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface AccountProps {
    user: User;
    onLogout: () => void;
    onUpdate: (user: User) => void;
}

const AccountComponent: React.FC<AccountProps> = ({ user, onLogout, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user.name);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        setName(user.name);
        setError('');
        setSuccess('');
    }, [user, isEditing]);

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name) {
            setError('Name cannot be empty.');
            return;
        }

        if (password && password.length < 6) {
            setError('New password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            const usersJSON = localStorage.getItem('users');
            let users: User[] = usersJSON ? JSON.parse(usersJSON) : [];
            
            const userIndex = users.findIndex(u => u.id === user.id);

            if (userIndex === -1) {
                setError('Could not find user data to update.');
                return;
            }

            const updatedUser = { ...users[userIndex] };
            updatedUser.name = name;
            if (password) {
                updatedUser.password = password;
            }

            users[userIndex] = updatedUser;
            localStorage.setItem('users', JSON.stringify(users));

            const { password: _, ...userWithoutPassword } = updatedUser;
            onUpdate(userWithoutPassword);
            
            setSuccess('Account updated successfully!');
            setIsEditing(false);
            setPassword('');
            setConfirmPassword('');

        } catch (err) {
            setError('Failed to update account. Please try again.');
            console.error(err);
        }
    };

    return (
        <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
            <div className="flex justify-between items-center border-b pb-4">
                <h2 className="text-3xl font-bold text-gray-800">My Account</h2>
                <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition">
                    Logout
                </button>
            </div>
            
            {success && <p className="text-green-700 bg-green-100 p-3 rounded-lg text-center text-sm">{success}</p>}
            {error && !isEditing && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-center text-sm">{error}</p>}
            
            {!isEditing ? (
                <div className="space-y-4 pt-4">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Name</p>
                        <p className="text-lg text-gray-900">{user.name}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Email</p>
                        <p className="text-lg text-gray-900">{user.email}</p>
                    </div>
                    <button onClick={() => setIsEditing(true)} className="w-full mt-4 py-3 text-white bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition">
                        Edit Account
                    </button>
                </div>
            ) : (
                <form onSubmit={handleUpdate} className="space-y-4 pt-4">
                    {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-center text-sm">{error}</p>}
                    <div>
                        <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                     <div>
                        <p className="text-sm font-medium text-gray-700">Email Address (cannot be changed)</p>
                        <p className="w-full px-4 py-2 mt-1 text-gray-500 bg-gray-200 border rounded-lg">{user.email}</p>
                    </div>
                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">New Password (optional)</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            placeholder="Leave blank to keep current"
                        />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm New Password</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            placeholder="Confirm if changing"
                        />
                    </div>
                    <div className="flex space-x-4 pt-2">
                        <button type="submit" className="w-full py-3 text-white bg-green-600 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition">
                            Save Changes
                        </button>
                        <button type="button" onClick={() => setIsEditing(false)} className="w-full py-3 text-gray-700 bg-gray-200 rounded-lg font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition">
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default AccountComponent;
