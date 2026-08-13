import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login({ email, password });
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao fazer login. Verifique suas credenciais.');
    }
  };

  return (
    
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      
      
      <form 
        onSubmit={handleSubmit} 
        className="flex flex-col gap-4 w-full max-w-sm p-8 bg-white rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Login iRepair
        </h2>
        
        {error && (
          <div className="text-red-700 bg-red-100 p-2 rounded text-center text-sm">
            {error}
          </div>
        )}
        
        <input 
          type="email" 
          placeholder="Digite seu e-mail" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required
          className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <input 
          type="password" 
          placeholder="Digite sua senha" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required
          className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <button 
          type="submit"
          className="p-3 bg-emerald-900 text-white font-bold rounded hover"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}