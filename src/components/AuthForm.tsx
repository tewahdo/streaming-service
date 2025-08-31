'use client';

import { useState } from 'react';

interface Props {
  type: 'login' | 'signup';
}

export default function AuthForm({ type }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${type === 'login' ? 'Logging in' : 'Signing up'} with ${email}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-gray-800 p-8 rounded-lg w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">{type === 'login' ? 'Login' : 'Sign Up'}</h2>

      <input
        type="email"
        placeholder="Email"
        className="px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        type="submit"
        className="px-6 py-2 bg-red-600 rounded-md hover:bg-red-700"
      >
        {type === 'login' ? 'Login' : 'Sign Up'}
      </button>

      <div className="flex flex-col gap-2 mt-4">
        <button className="px-6 py-2 bg-blue-600 rounded-md hover:bg-blue-700">
          Continue with Google
        </button>
        <button className="px-6 py-2 bg-blue-800 rounded-md hover:bg-blue-900">
          Continue with Facebook
        </button>
      </div>
    </form>
  );
}
