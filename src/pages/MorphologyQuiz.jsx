import React, { useState } from "react";

export default function MorphologyQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: "变形学的核心原则是什么？",
      options: ["意志、清晰、专注", "速度、力量、魔杖", "药剂、符号、手势"],
      answer: 0,
    },
    {
      question: "把一只动物变成杯子属于哪种变形？",
      options: ["活物转化", "非生命转化", "元素变形"],
      answer: 0,
    },
  ];

  const handleAnswer = (index) => {
    if (index === questions[step].answer) {
      setScore(score + 1);
    }
    setStep(step + 1);
  };

  if (step >= questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-indigo-200">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold mb-4">测验完成！</h2>
          <p className="text-lg mb-6">你的得分是：{score} / {questions.length}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-indigo-200">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full">
        <h2 className="text-xl font-semibold mb-4">{questions[step].question}</h2>
        <div className="space-y-3">
          {questions[step].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className="w-full py-2 bg-gray-100 rounded-lg hover:bg-indigo-100 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
