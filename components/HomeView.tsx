import React from 'react';
import { ViewState } from '../types';
import { ShieldAlert, TrendingUp, Zap } from 'lucide-react';

interface HomeViewProps {
  onStart: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onStart }) => {
  return (
    <div className="animate-fade-in space-y-12 pb-10">
      <div className="text-center py-10 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
          复盘是<span className="text-teal-600">自我进化</span>的最佳方法
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto italic">
          “经验不经过复盘，只是经历。”
        </p>
        <div className="mt-8">
            <button 
                onClick={onStart}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:-translate-y-1 active:scale-95 text-lg"
            >
                新建一个复盘
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-teal-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-3">
            <ShieldAlert className="text-teal-600 mr-2" size={24} />
            <h3 className="font-bold text-lg text-gray-800">避免同一个坑掉两次</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            通过系统性复盘识别错误模式，建立防错机制，下次直接绕过陷阱。
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-teal-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-3">
            <TrendingUp className="text-teal-600 mr-2" size={24} />
            <h3 className="font-bold text-lg text-gray-800">认知的复利</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            将零散的经历提炼成可复制的方法论，让每一次行动都成为资产。
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-teal-500 hover:shadow-lg transition-shadow">
           <div className="flex items-center mb-3">
            <Zap className="text-teal-600 mr-2" size={24} />
            <h3 className="font-bold text-lg text-gray-800">拒绝低水平勤奋</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            不要用战术上的勤奋掩盖战略上的懒惰。深度思考比盲目行动更重要。
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeView;