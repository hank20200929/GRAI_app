import React from 'react';
import { Moon, Briefcase, CheckCircle2 } from 'lucide-react';

const ScenariosView: React.FC = () => {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto px-4 pb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">不同场景的复盘清单</h2>
      
      <div className="grid grid-cols-1 gap-6">
        {/* Daily Review */}
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-indigo-500">
          <div className="flex items-center mb-4">
            <div className="bg-indigo-100 p-2 rounded-full mr-3">
                <Moon className="text-indigo-600" size={24} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-900">每日复盘</h3>
                <p className="text-sm text-gray-500">睡前 10 分钟 · 清空大脑</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <ul className="space-y-3">
                <li className="flex items-start">
                    <CheckCircle2 className="text-indigo-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700">今天最重要的3件事做完了吗？</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="text-indigo-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700"><strong>高光时刻：</strong>今天做得最好的一件事是什么？</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="text-indigo-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700"><strong>改进点：</strong>今天最后悔的一件事是什么？</span>
                </li>
            </ul>
          </div>
        </div>

        {/* Project Review */}
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
           <div className="flex items-center mb-4">
            <div className="bg-orange-100 p-2 rounded-full mr-3">
                <Briefcase className="text-orange-600" size={24} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-900">项目/事件复盘</h3>
                <p className="text-sm text-gray-500">里程碑节点 · 团队同步</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <ul className="space-y-3">
                <li className="flex items-start">
                    <CheckCircle2 className="text-orange-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700"><strong>硬指标：</strong>目标达成率、预算控制、时间节点是否符合预期？</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="text-orange-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700"><strong>软实力：</strong>信息同步是否及时？团队氛围如何？</span>
                </li>
                 <li className="flex items-start">
                    <CheckCircle2 className="text-orange-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-700"><strong>意外管理：</strong>出现了哪些预料之外的情况？是如何处理的？</span>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenariosView;