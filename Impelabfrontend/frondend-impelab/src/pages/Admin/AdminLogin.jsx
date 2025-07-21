import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8000/api/admin/login', {
        email,
        motDePasse
      });

      localStorage.setItem('adminToken', response.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-[#e0f7f6] to-[#c5f2ef] px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-2xl"
      >
        <h2 className="text-4xl font-extrabold text-center text-[#0DA39A] mb-8">
          Connexion Admin
        </h2>

        {error && (
          <div className="text-red-600 bg-red-100 px-4 py-3 mb-5 rounded-md text-base text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-lg font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="w-full px-5 py-3 mt-2 text-[1.1rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0DA39A]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="exemple@admin.com"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700">Mot de passe</label>
            <input
              type="password"
              className="w-full px-5 py-3 mt-2 text-[1.1rem] border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0DA39A]"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#0DA39A] hover:bg-[#0b8f89] text-white font-semibold text-lg py-3 rounded-xl transition duration-200"
          >
            Se connecter
          </button>
        </form>
      </motion.div>
    </div>
  );
}
