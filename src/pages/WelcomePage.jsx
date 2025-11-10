import React from "react";

export default function WelcomePage({ onSelectHouse }) {
  const houses = ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-100 to-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full">
        <h1 className="text-2xl font-bold mb-4">霍格沃兹助教测验</h1>
        <p className="text-gray-600 mb-6">请选择你的学院：</p>
        <div className="grid grid-cols-2 gap-4">
          {houses.map((house) => (
            <button
              key={house}
              onClick={() => onSelectHouse(house)}
              className="bg-gray-100 hover:bg-purple-200 transition-colors py-2 rounded-lg"
            >
              {house}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
