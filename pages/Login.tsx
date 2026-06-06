
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || (role === 'student' ? 'Alex Student' : 'Dr. Miller'),
      email: email,
      role: role,
      avatar: `https://picsum.photos/seed/${email}/100/100`
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gray-50">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Form Section */}
        <div className="p-8 md:p-12">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-500">
              {isRegister 
                ? 'Join thousands of students and tutors today.' 
                : 'Enter your credentials to access your dashboard.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  role === 'student' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  role === 'teacher' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'
                }`}
              >
                Teacher
              </button>
            </div>

            {isRegister && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="name@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 hover:shadow-indigo-200 active:scale-[0.98]"
            >
              {isRegister ? 'Join Community' : 'Sign In Now'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-indigo-600 font-bold hover:underline"
              >
                {isRegister ? 'Sign In' : 'Sign Up Free'}
              </button>
            </p>
          </div>
        </div>

        {/* Visual Section */}
        <div className="hidden md:block relative bg-indigo-600">
          <img
            src="https://picsum.photos/seed/learn/800/1200"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
            alt="Learning Background"
          />
          <div className="absolute inset-0 p-12 flex flex-col justify-end text-white">
            <h3 className="text-4xl font-bold mb-4 leading-tight">Empowering education through community.</h3>
            <p className="text-indigo-100 text-lg">
              Access the best PCMB resources and expert tutors in one unified platform.
            </p>
            <div className="mt-12 flex gap-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="" />
                ))}
              </div>
              <p className="text-sm font-medium">Join 5,000+ active students</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
