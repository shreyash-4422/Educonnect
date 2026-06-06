
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SubjectType, Chapter, StudyMaterial, User } from '../types';
import { SUBJECT_METADATA, CHAPTERS } from '../constants';
import { geminiService } from '../services/geminiService';

interface SubjectDetailProps {
  user: User | null;
}

const SubjectDetail: React.FC<SubjectDetailProps> = ({ user }) => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'chapters' | 'materials' | 'notes'>('chapters');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [isAskingAi, setIsAskingAi] = useState(false);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Normalize subject
  const subjectKey = (subjectId?.charAt(0).toUpperCase() + subjectId?.slice(1)) as SubjectType;
  const meta = SUBJECT_METADATA[subjectKey];
  const chapters = CHAPTERS[subjectKey] || [];

  useEffect(() => {
    if (!meta) navigate('/');
    
    // Load local materials
    const stored = localStorage.getItem(`materials_${subjectKey}`);
    if (stored) setMaterials(JSON.parse(stored));
    else {
      // Seed initial materials
      const initial: StudyMaterial[] = [
        {
          id: '1',
          title: 'Introduction Guide',
          fileName: `${subjectId}_intro.pdf`,
          fileType: 'application/pdf',
          fileSize: '2.4 MB',
          uploadedBy: 'Prof. Miller',
          uploadDate: '2023-10-15',
          subject: subjectKey
        }
      ];
      setMaterials(initial);
      localStorage.setItem(`materials_${subjectKey}`, JSON.stringify(initial));
    }
  }, [subjectId, meta, navigate, subjectKey]);

  const handleAskAi = async () => {
    if (!aiQuestion.trim() || !selectedChapter) return;
    setIsAskingAi(true);
    setAiAnswer('');
    const answer = await geminiService.askTutor(subjectKey, selectedChapter.name, aiQuestion);
    setAiAnswer(answer || '');
    setIsAskingAi(false);
  };

  const handleFileUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const file = (e.currentTarget.elements.namedItem('file') as HTMLInputElement).files?.[0];

    if (file) {
      const newMaterial: StudyMaterial = {
        id: Date.now().toString(),
        title: title || file.name,
        fileName: file.name,
        fileType: file.type,
        fileSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        uploadedBy: user?.name || 'Anonymous Teacher',
        uploadDate: new Date().toISOString().split('T')[0],
        subject: subjectKey
      };
      const updated = [newMaterial, ...materials];
      setMaterials(updated);
      localStorage.setItem(`materials_${subjectKey}`, JSON.stringify(updated));
      setIsUploadModalOpen(false);
    }
  };

  if (!meta) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className={`p-8 rounded-3xl ${meta.bgColor} border ${meta.borderColor} mb-8 flex flex-col md:flex-row items-center gap-6`}>
        <div className={`${meta.color} text-white p-4 rounded-2xl shadow-lg`}>
          {meta.icon}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-900">{subjectKey} Portal</h1>
          <p className={`${meta.textColor} font-medium`}>Total {chapters.length} Chapters • {materials.length} Materials available</p>
        </div>
        <div className="md:ml-auto">
          {user?.role === 'teacher' && (
            <button 
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-white text-gray-900 px-6 py-2 rounded-xl font-semibold shadow-sm hover:shadow-md border border-gray-200 transition-all flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload Material
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {(['chapters', 'materials', 'notes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium text-sm transition-all border-b-2 capitalize ${
              activeTab === tab 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {activeTab === 'chapters' && (
            <div className="space-y-4">
              {chapters.map((chapter) => (
                <div 
                  key={chapter.id}
                  onClick={() => setSelectedChapter(chapter)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                    selectedChapter?.id === chapter.id 
                      ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500' 
                      : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{chapter.name}</h3>
                      <p className="text-gray-500 mt-1">{chapter.description}</p>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-gray-100">
                      <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {materials.map((file) => (
                <div key={file.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4 hover:shadow-sm">
                  <div className="bg-orange-50 text-orange-600 p-3 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">{file.title}</h4>
                    <p className="text-xs text-gray-500">{file.fileSize} • {file.uploadedBy}</p>
                  </div>
                  <button className="text-gray-400 hover:text-indigo-600 p-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm min-h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Community Notes</h3>
                <button className="text-indigo-600 text-sm font-semibold">+ New Note</button>
              </div>
              <div className="flex flex-col items-center justify-center h-full opacity-50">
                <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <p>No notes for this subject yet. Be the first to add one!</p>
              </div>
            </div>
          )}
        </div>

        {/* AI Tutor Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-xl shadow-indigo-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Ask AI Tutor</h3>
            </div>
            
            {selectedChapter ? (
              <>
                <p className="text-sm text-indigo-100 mb-4">
                  Ask any doubt about <span className="font-bold underline">{selectedChapter.name}</span>.
                </p>
                <textarea
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="e.g., Explain Gauss's Law in simple terms..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-sm placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 mb-4 h-24"
                />
                <button
                  onClick={handleAskAi}
                  disabled={isAskingAi || !aiQuestion}
                  className="w-full bg-white text-indigo-600 py-2 rounded-xl font-bold hover:bg-indigo-50 transition-colors disabled:opacity-50"
                >
                  {isAskingAi ? 'Thinking...' : 'Get Answer'}
                </button>
              </>
            ) : (
              <p className="text-sm text-indigo-100 italic">
                Please select a chapter from the list to start asking questions.
              </p>
            )}

            {aiAnswer && (
              <div className="mt-6 bg-white/10 rounded-xl p-4 border border-white/10 max-h-64 overflow-y-auto custom-scrollbar">
                <p className="text-xs uppercase font-bold text-indigo-200 mb-2">Answer</p>
                <div className="text-sm leading-relaxed whitespace-pre-wrap">{aiAnswer}</div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold mb-4">Study Statistics</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Progress</span>
                <span className="font-semibold">35%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className={`h-2 rounded-full ${meta.color} w-[35%]`}></div>
              </div>
              <p className="text-xs text-gray-400">Complete 3 more chapters to unlock the practice quiz.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Upload Study Material</h2>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleFileUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Title</label>
                <input 
                  name="title" 
                  type="text" 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="e.g. Optics Revision Sheet" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select File</label>
                <input 
                  name="file" 
                  type="file" 
                  required 
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
              >
                Publish to Community
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectDetail;
