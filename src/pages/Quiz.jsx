import { useState } from 'react';
import quizJson from '@/data/quizData.json';

export default function Quiz() {
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState({}); // Stores { questionId: "Option" }
  const [submitted, setSubmitted] = useState(false);

  const questions = quizJson.questions;
  const currentQ = questions[currentPage];

  const handleOptionSelect = (option) => {
    setAnswers({ ...answers, [currentQ.id]: option });
  };

  const handleSubmit = () => {
    // Mock DB Call
    console.log("Saving to DB:", answers);
    setSubmitted(true);
  };

  if (submitted) {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg text-center mt-10">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
        <h2 className="text-2xl font-bold text-gray-800">Quiz Completed!</h2>
        <div className="flex justify-center gap-8 mt-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{answeredCount}</div>
            <div className="text-gray-500 text-sm">Answered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">{questions.length - answeredCount}</div>
            <div className="text-gray-500 text-sm">Skipped</div>
          </div>
        </div>
        <button onClick={() => window.location.reload()} className="mt-8 px-6 py-2 bg-gray-900 text-white rounded hover:bg-gray-700">Restart</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
          <h3 className="text-xl font-bold">Quiz Time</h3>
          <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">Q {currentPage + 1} / {questions.length}</span>
        </div>
        
        <div className="p-8">
          <p className="text-xl font-medium text-gray-800 mb-6">{currentQ.question}</p>
          <div className="space-y-3">
            {currentQ.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleOptionSelect(opt)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                  answers[currentQ.id] === opt 
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200 text-blue-700 font-medium' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-6 flex justify-between border-t border-gray-100">
          <button
            disabled={currentPage === 0}
            onClick={() => setCurrentPage(p => p - 1)}
            className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 disabled:opacity-50"
          >
            Previous
          </button>
          
          {currentPage === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-lg shadow-green-600/30"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={() => setCurrentPage(p => p + 1)}
              className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/30"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}