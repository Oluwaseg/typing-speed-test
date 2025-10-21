'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeElapsed: number;
}

interface TestResult {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeElapsed: number;
  errors: number;
}

const PARAGRAPHS = [
  "The quick brown fox jumps over the lazy dog. This classic pangram contains every letter of the alphabet and is perfect for testing typing speed and accuracy. Practice makes perfect when it comes to typing efficiently.",
  "Technology has revolutionized the way we communicate and work in the modern world. From smartphones to artificial intelligence, innovation continues to shape our daily lives and future possibilities.",
  "Nature provides us with incredible beauty and wonder. Mountains, oceans, forests, and wildlife create a diverse ecosystem that we must protect and preserve for future generations to enjoy.",
  "Learning new skills requires dedication, practice, and patience. Whether it's playing a musical instrument, mastering a language, or developing coding abilities, consistent effort leads to improvement.",
  "The human brain is an extraordinary organ capable of processing vast amounts of information. Memory, creativity, and problem-solving abilities make us unique among all living creatures on Earth.",
  "Cooking is both an art and a science that brings people together. Experimenting with different ingredients and techniques can lead to delicious discoveries and memorable dining experiences.",
  "Travel broadens the mind and exposes us to different cultures, traditions, and perspectives. Exploring new places helps us appreciate the diversity and richness of our world.",
  "Books are windows to other worlds, offering knowledge, entertainment, and inspiration. Reading regularly enhances vocabulary, improves focus, and stimulates imagination and creativity.",
  "Music has the power to evoke emotions, tell stories, and bring people together across cultures and generations. It serves as a universal language that transcends barriers and connects hearts.",
  "Exercise and physical activity are essential for maintaining good health and well-being. Regular movement strengthens the body, improves mood, and enhances overall quality of life."
];

export default function TypingSpeedTest() {
  const [currentParagraph, setCurrentParagraph] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isTestActive, setIsTestActive] = useState(false);
  const [isTestComplete, setIsTestComplete] = useState(false);
  const [stats, setStats] = useState<TypingStats>({
    wpm: 0,
    accuracy: 0,
    correctChars: 0,
    incorrectChars: 0,
    totalChars: 0,
    timeElapsed: 0
  });
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize with a random paragraph
  useEffect(() => {
    const randomParagraph = PARAGRAPHS[Math.floor(Math.random() * PARAGRAPHS.length)];
    setCurrentParagraph(randomParagraph);
  }, []);

  // Calculate statistics
  const calculateStats = useCallback((input: string, paragraph: string, timeElapsed: number): TypingStats => {
    let correctChars = 0;
    let incorrectChars = 0;
    const minLength = Math.min(input.length, paragraph.length);
    
    for (let i = 0; i < minLength; i++) {
      if (input[i] === paragraph[i]) {
        correctChars++;
      } else {
        incorrectChars++;
      }
    }
    
    if (input.length > paragraph.length) {
      incorrectChars += input.length - paragraph.length;
    }
    
    const totalChars = correctChars + incorrectChars;
    const accuracy = totalChars > 0 ? (correctChars / totalChars) * 100 : 100;
    const wpm = timeElapsed > 0 ? (correctChars / 5) / (timeElapsed / 60) : 0;
    
    return {
      wpm: Math.round(wpm),
      accuracy: Math.round(accuracy * 100) / 100,
      correctChars,
      incorrectChars,
      totalChars,
      timeElapsed
    };
  }, []);

  // Update stats during typing
  useEffect(() => {
    if (isTestActive && startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000;
      const newStats = calculateStats(userInput, currentParagraph, timeElapsed);
      setStats(newStats);
    }
  }, [userInput, isTestActive, startTime, currentParagraph, calculateStats]);

  // Timer interval
  useEffect(() => {
    if (isTestActive && startTime) {
      intervalRef.current = setInterval(() => {
        const timeElapsed = (Date.now() - startTime) / 1000;
        setStats(prev => ({ ...prev, timeElapsed }));
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTestActive, startTime]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    
    if (!isTestActive && value.length > 0) {
      setIsTestActive(true);
      setStartTime(Date.now());
    }
    
    setUserInput(value);
    
    // Check if test is complete
    if (value === currentParagraph) {
      setIsTestActive(false);
      setIsTestComplete(true);
      const finalStats = calculateStats(value, currentParagraph, (Date.now() - startTime!) / 1000);
      setTestResult({
        ...finalStats,
        errors: finalStats.incorrectChars
      });
      setShowModal(true);
    }
  };

  // Start new test
  const startNewTest = () => {
    const randomParagraph = PARAGRAPHS[Math.floor(Math.random() * PARAGRAPHS.length)];
    setCurrentParagraph(randomParagraph);
    setUserInput('');
    setIsTestActive(false);
    setIsTestComplete(false);
    setStats({
      wpm: 0,
      accuracy: 0,
      correctChars: 0,
      incorrectChars: 0,
      totalChars: 0,
      timeElapsed: 0
    });
    setTestResult(null);
    setShowModal(false);
    setStartTime(null);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Render character highlighting
  const renderParagraph = () => {
    return currentParagraph.split('').map((char, index) => {
      let className = 'text-gray-400';
      
      if (index < userInput.length) {
        if (userInput[index] === char) {
          className = 'text-green-500 bg-green-100 dark:bg-green-900';
        } else {
          className = 'text-red-500 bg-red-100 dark:bg-red-900';
        }
      } else if (index === userInput.length) {
        className = 'text-blue-500 bg-blue-100 dark:bg-blue-900 animate-pulse';
      }
      
      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  // Progress calculation
  const progress = currentParagraph.length > 0 ? (userInput.length / currentParagraph.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Typing Speed Test
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Test your typing speed with random paragraphs and get detailed statistics
          </p>
        </div>

        {/* Stats Display */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.wpm}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">WPM</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.accuracy}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {Math.floor(stats.timeElapsed)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Seconds</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.correctChars}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Correct</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
            Progress: {Math.round(progress)}%
          </div>
        </div>

        {/* Text Display */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md mb-6">
          <div className="text-lg leading-relaxed font-mono">
            {renderParagraph()}
          </div>
        </div>

        {/* Input Area */}
        <div className="mb-6">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={handleInputChange}
            placeholder="Start typing here..."
            className="w-full h-32 p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none resize-none text-lg font-mono bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
            disabled={isTestComplete}
            autoFocus
          />
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          <button
            onClick={startNewTest}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
          >
            {isTestComplete ? 'Try Another Test' : 'New Test'}
          </button>
        </div>

        {/* Final Score Modal */}
        {showModal && testResult && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full shadow-xl">
              <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
                Test Complete! 🎉
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Words Per Minute:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{testResult.wpm} WPM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Accuracy:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">{testResult.accuracy}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Time:</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    {Math.floor(testResult.timeElapsed)}s
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Correct Characters:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">{testResult.correctChars}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Errors:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">{testResult.errors}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={startNewTest}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Try Again
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
