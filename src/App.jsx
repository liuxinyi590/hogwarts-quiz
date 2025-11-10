import React, { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import MorphologyQuiz from "./pages/MorphologyQuiz";
import CharmsQuiz from "./pages/CharmsQuiz";

export default function App() {
  const [house, setHouse] = useState(null);
  const [subject, setSubject] = useState(null);

  // 选择学院后执行
  const handleSelectHouse = (selectedHouse) => {
    setHouse(selectedHouse);
  };

  // 选择科目后执行
  const handleSelectSubject = (selectedSubject) => {
    setSubject(selectedSubject);
  };

  // 第一步：没选学院 → 显示欢迎页
  if (!house) {
    return <WelcomePage onSelectHouse={handleSelectHouse} />;
  }

  // 第二步：选了学院但没选科目 → 让他选科目
  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-100 to-orange-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-xl font-bold mb-4">
            你是 {house} 学院的助教！请选择你要辅导的学科：
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleSelectSubject("变形学")}
              className="bg-gray-100 hover:bg-yellow-200 transition-colors py-2 rounded-lg"
            >
              变形学
            </button>
            <button
              onClick={() => handleSelectSubject("魔咒学")}
              className="bg-gray-100 hover:bg-yellow-200 transition-colors py-2 rounded-lg"
            >
              魔咒学
            </button>
            <button
              onClick={() => handleSelectSubject("黑魔法防御术")}
              className="bg-gray-100 hover:bg-yellow-200 transition-colors py-2 rounded-lg"
            >
              黑魔法防御术
            </button>
            <button
              onClick={() => handleSelectSubject("魔药学")}
              className="bg-gray-100 hover:bg-yellow-200 transition-colors py-2 rounded-lg"
            >
              魔药学
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 第三步：选择了变形学 → 显示测验页面
  if (subject === "变形学") {
    return <MorphologyQuiz />;
  }

  if (subject === "魔咒学") {
    return <CharmsQuiz />;
  }
  // 其他学科暂未制作
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">✨{subject} 测验正在筹备中✨</h2>
        <button
          onClick={() => setSubject(null)}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          返回选择
        </button>
      </div>
    </div>
  );
}
