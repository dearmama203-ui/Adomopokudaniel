import React, { useState } from 'react';

const AdomOpokuDanielPlatform = () => {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});

  const curriculum = [
    { 
      title: "Introduction to Photosynthesis", 
      content: "Learn how plants turn sunlight into energy through the process of photosynthesis. Plants use sunlight, water, and carbon dioxide to create glucose and oxygen. This is one of the most important processes on Earth!", 
      type: "Reading" 
    },
    { 
      title: "The Periodic Table Basics", 
      content: "Understanding atoms and elements. The periodic table organizes all known elements by their properties. Each element has unique characteristics that determine how it interacts with other elements.", 
      type: "Video" 
    },
    { 
      title: "Ecosystems and Food Webs", 
      content: "How energy flows through an environment. Food webs show the relationships between producers, consumers, and decomposers. Energy flows from the sun through plants and animals in a continuous cycle.", 
      type: "Quiz",
      questions: [
        { question: "What do plants use to make food?", options: ["Water", "Sunlight", "Carbon Dioxide", "All of the above"], correct: 3 },
        { question: "What is the first step in a food web?", options: ["Consumers eat plants", "Producers make energy", "Decomposers break down matter", "Animals hunt"], correct: 1 }
      ]
    }
  ];

  const handleCompleteLesson = () => {
    if (!completedLessons.includes(currentLesson)) {
      setCompletedLessons([...completedLessons, currentLesson]);
      alert("🎉 Lesson marked as complete!");
    } else {
      alert("✓ You've already completed this lesson!");
    }
  };

  const handleQuizAnswer = (questionIndex, answerIndex) => {
    setQuizAnswers({
      ...quizAnswers,
      [`${currentLesson}-${questionIndex}`]: answerIndex
    });
  };

  const handleQuizSubmit = () => {
    const quiz = curriculum[currentLesson].questions;
    let correct = 0;
    
    quiz.forEach((q, idx) => {
      if (quizAnswers[`${currentLesson}-${idx}`] === q.correct) {
        correct++;
      }
    });

    const score = Math.round((correct / quiz.length) * 100);
    alert(`Quiz Complete! You scored ${score}% (${correct}/${quiz.length})`);
    
    if (score >= 70 && !completedLessons.includes(currentLesson)) {
      setCompletedLessons([...completedLessons, currentLesson]);
    }
  };

  const nextLesson = () => {
    if (currentLesson < curriculum.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const prevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
    }
  };

  const progressPercentage = Math.round((completedLessons.length / curriculum.length) * 100);
  const isLessonCompleted = completedLessons.includes(currentLesson);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold italic">🎓 Adom Opoku Daniel Learning Platform</h1>
        <p className="text-sm opacity-90">Science 6 Mastery - Your Journey to Success</p>
      </header>

      {/* Progress Bar */}
      <div className="bg-white shadow-md px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
            <span className="text-sm font-bold text-blue-700">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-2">{completedLessons.length} of {curriculum.length} lessons completed</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 p-6">
        {/* Sidebar - Lesson List */}
        <aside 
          className="w-full md:w-1/3 bg-white rounded-lg shadow-lg p-4"
          role="navigation"
          aria-label="Lesson navigation"
        >
          <h2 className="font-bold text-lg border-b-2 border-blue-700 pb-3 mb-4 text-gray-800">Science 6 Modules</h2>
          {curriculum.map((lesson, index) => (
            <button 
              key={index}
              onClick={() => setCurrentLesson(index)}
              aria-current={currentLesson === index ? "page" : undefined}
              aria-label={`${lesson.title} - ${lesson.type}${completedLessons.includes(index) ? ' - Completed' : ''}`}
              className={`w-full text-left p-4 mb-3 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                currentLesson === index 
                  ? 'bg-blue-100 border-l-4 border-blue-700 shadow-md' 
                  : 'hover:bg-gray-100 border-l-4 border-transparent'
              } ${completedLessons.includes(index) ? 'ring-2 ring-green-400' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {completedLessons.includes(index) ? '✅' : '📚'}
                </span>
                <div className="flex-1">
                  <span className="text-xs font-bold text-gray-500 uppercase">{lesson.type}</span>
                  <p className="font-semibold text-gray-800">{lesson.title}</p>
                </div>
              </div>
            </button>
          ))}
        </aside>

        {/* Main Content Area */}
        <main 
          className="w-full md:w-2/3 bg-white rounded-lg shadow-xl p-8"
          role="main"
        >
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">{curriculum[currentLesson].title}</h2>
            <div className="flex items-center gap-2">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                {curriculum[currentLesson].type}
              </span>
              {isLessonCompleted && (
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  ✓ Completed
                </span>
              )}
            </div>
          </div>

          <div className="prose lg:prose-xl text-gray-700 mb-8">
            <p className="leading-relaxed">{curriculum[currentLesson].content}</p>
          </div>

          {/* Quiz Section */}
          {curriculum[currentLesson].type === "Quiz" && curriculum[currentLesson].questions && (
            <div className="bg-blue-50 p-6 rounded-lg mb-8 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quiz Time! 📝</h3>
              {curriculum[currentLesson].questions.map((q, qIdx) => (
                <div key={qIdx} className="mb-6 pb-6 border-b border-blue-200 last:border-b-0">
                  <p className="font-semibold text-gray-800 mb-3">{qIdx + 1}. {q.question}</p>
                  <div className="space-y-2">
                    {q.options.map((option, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizAnswer(qIdx, oIdx)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          quizAnswers[`${currentLesson}-${qIdx}`] === oIdx
                            ? 'bg-blue-600 text-white font-semibold'
                            : 'bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-6 h-6 flex items-center justify-center border-2 rounded">
                            {quizAnswers[`${currentLesson}-${qIdx}`] === oIdx ? '✓' : oIdx + 1}
                          </span>
                          {option}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button 
                onClick={handleQuizSubmit}
                className="w-full mt-6 px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors"
              >
                Submit Quiz
              </button>
            </div>
          )}

          {/* Placeholder for Video or Interactive Content */}
          {curriculum[currentLesson].type !== "Quiz" && (
            <div className="mt-8 h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center border-dashed border-2 border-gray-400">
              <div className="text-center">
                <p className="text-gray-600 font-semibold text-lg">🎬 Interactive {curriculum[currentLesson].type} Content</p>
                <p className="text-gray-500 text-sm mt-2">[Placeholder for multimedia]</p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-10 flex justify-between gap-4">
            <button 
              onClick={prevLesson}
              disabled={currentLesson === 0}
              aria-label="Go to previous lesson"
              className="px-6 py-3 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ← Previous
            </button>
            
            {curriculum[currentLesson].type !== "Quiz" && (
              <button 
                onClick={handleCompleteLesson}
                aria-label="Mark this lesson as complete"
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  isLessonCompleted
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isLessonCompleted ? '✓ Completed' : 'Complete Lesson'}
              </button>
            )}

            <button 
              onClick={nextLesson}
              disabled={currentLesson === curriculum.length - 1}
              aria-label="Go to next lesson"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next →
            </button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-10">
        <p>© 2026 Adom Opoku Daniel Learning Platform | Science 6 Curriculum</p>
      </footer>
    </div>
  );
};

export default AdomOpokuDanielPlatform;