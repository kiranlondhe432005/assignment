import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useNavigate, Link } from 'react-router-dom';
import { Wallet } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await register(name, email, password);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[80%] -left-[10%] w-[50%] h-[50%] bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -top-[20%] -right-[10%] w-[40%] h-[40%] bg-teal-600/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <Card className="w-full max-w-md p-8 z-10 relative backdrop-blur-md bg-surface/80">
        <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-xl flex items-center justify-center mb-6 mx-auto">
           <Wallet className="w-6 h-6 text-teal-600 dark:text-teal-400" />
        </div>
        <h2 className="text-2xl font-bold text-center text-textMain mb-2">Create an Account</h2>
        <p className="text-center text-textMuted mb-6">Start managing your finances</p>
        
        {error && <div className="p-3 mb-4 text-sm text-red-600 bg-red-100 rounded-lg">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            id="name" 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <Input 
            label="Email Address" 
            id="email" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <Input 
            label="Password" 
            id="password" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <Button type="submit" className="w-full mt-6" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-textMuted">
          Already have an account? <Link to="/login" className="text-teal-600 hover:text-teal-500 font-medium">Log in</Link>
        </p>
      </Card>
    </div>
  );
}
