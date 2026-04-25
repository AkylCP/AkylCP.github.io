import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    subject: 'Math',
    grade: 7,
    question: 'Solve for x: 3x - 5 = 10',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 15'],
    correctAnswer: 2
  },
  {
    id: '2',
    subject: 'Physics',
    grade: 9,
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Pascal', 'Newton', 'Watt'],
    correctAnswer: 2
  },
  {
    id: '3',
    subject: 'English',
    grade: 8,
    question: 'Identify the synonym for "Exuberant":',
    options: ['Tired', 'Enthusiastic', 'Angry', 'Silent'],
    correctAnswer: 1
  },
  {
    id: '4',
    subject: 'Biology',
    grade: 10,
    question: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
    correctAnswer: 2
  },
  {
    id: '5',
    subject: 'History',
    grade: 9,
    question: 'Who was the first President of the Kyrgyz Republic?',
    options: ['Askar Akayev', 'Kurmanbek Bakiyev', 'Almazbek Atambayev', 'Sooronbay Jeenbekov'],
    correctAnswer: 0
  }
  // Add more questions as needed to satisfy the various modes
];
