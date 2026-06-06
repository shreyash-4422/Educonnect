
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SubjectType } from '../types';
import { SUBJECT_METADATA } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleSubjectClick = (subject: SubjectType) => {
    navigate(`/subject/${subject.toLowerCase()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Welcome to <span className="text-indigo-600">EduConnect</span>
        </h1>
        <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
          Explore your subjects, access study materials, and connect with expert tutors across PCMB.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(SUBJECT_METADATA).map(([subject, meta]) => (
          <div
            key={subject}
            onClick={() => handleSubjectClick(subject as SubjectType)}
            className="relative group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${meta.color} group-hover:scale-150 transition-transform duration-500`}></div>
            
            <div className={`${meta.bgColor} ${meta.textColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
              {meta.icon}
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{subject}</h3>
            <p className="text-gray-500 text-sm mb-6">
              Access curated notes, chapter-wise materials and expert guidance.
            </p>
            
            <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform">
              <span>View Materials</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Community Section */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-indigo-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">Real-time Tutor Support</h2>
          <p className="text-indigo-100 text-lg mb-8">
            Stuck on a problem? Our chat room connects you instantly with qualified teachers to solve your doubts in minutes.
          </p>
          <button 
            onClick={() => navigate('/chat')}
            className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            Join Chat Room
          </button>
        </div>
        <div className="relative hidden md:block">
           <img 
            src="https://picsum.photos/seed/edu/600/400" 
            alt="Students collaborating" 
            className="rounded-2xl shadow-2xl rotate-3"
          />
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 opacity-20 rounded-full -ml-32 -mb-32"></div>
      </div>
    </div>
  );
};

export default Home;
