import React, { useState } from "react";

export default function CharmsQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: "“羽加迪姆 勒维奥萨（Wingardium Leviosa）”的作用是什么？",
      options: ["让物体漂浮", "点燃火焰", "让门打开"],
      answer: 0,
    },
    {
      question: "正确施展魔咒的关键是什么？",
      options: ["手势与发音", "力量与速度", "魔杖材质"],
      answer: 0,
    },
    {
      question: "哪个咒语可以让光亮出现？",
      options: ["Lumos", "Nox", "Alohomora"],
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-100 to-orange-200">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold mb-4">测验完成 ✨</h2>
          <p className="text-lg mb-6">你的得分是：{score} / {questions.length}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-100 to-orange-200">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full">
        <h2 className="text-xl font-semibold mb-4">{questions[step].question}</h2>
        <div className="space-y-3">
          {questions[step].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className="w-full py-2 bg-gray-100 rounded-lg hover:bg-yellow-100 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
                                                                                                                                                                     