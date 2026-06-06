
import React from 'react';
import { SubjectType, Chapter } from './types';

export const SUBJECT_METADATA = {
  [SubjectType.PHYSICS]: {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'bg-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700'
  },
  [SubjectType.CHEMISTRY]: {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    color: 'bg-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700'
  },
  [SubjectType.MATHEMATICS]: {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: 'bg-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700'
  },
  [SubjectType.BIOLOGY]: {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: 'bg-pink-500',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-700'
  }
};

export const CHAPTERS: Record<SubjectType, Chapter[]> = {
  [SubjectType.PHYSICS]: [
    { id: 'p1', name: 'Electrostatics', description: 'Study of electric charges at rest.' },
    { id: 'p2', name: 'Current Electricity', description: 'Understanding flow of charge and resistance.' },
    { id: 'p3', name: 'Optics', description: 'Reflection and refraction of light waves.' },
    { id: 'p4', name: 'Modern Physics', description: 'Quantum mechanics and atomic structure.' }
  ],
  [SubjectType.CHEMISTRY]: [
    { id: 'c1', name: 'Solid State', description: 'Properties and structure of solid matter.' },
    { id: 'c2', name: 'Solutions', description: 'Concentration terms and colligative properties.' },
    { id: 'c3', name: 'Organic Chemistry', description: 'Functional groups and reaction mechanisms.' },
    { id: 'c4', name: 'Electrochemistry', description: 'Chemical energy to electrical energy conversion.' }
  ],
  [SubjectType.MATHEMATICS]: [
    { id: 'm1', name: 'Calculus', description: 'Differentiation and integration techniques.' },
    { id: 'm2', name: 'Matrices & Determinants', description: 'Linear algebra and system of equations.' },
    { id: 'm3', name: 'Probability', description: 'Random variables and distributions.' },
    { id: 'm4', name: 'Trigonometry', description: 'Inverse functions and identities.' }
  ],
  [SubjectType.BIOLOGY]: [
    { id: 'b1', name: 'Genetics', description: 'Inheritance and molecular basis of biology.' },
    { id: 'b2', name: 'Ecology', description: 'Organisms and their environment interaction.' },
    { id: 'b3', name: 'Human Physiology', description: 'Functioning of human body systems.' },
    { id: 'b4', name: 'Plant Physiology', description: 'Photosynthesis and respiration in plants.' }
  ]
};
