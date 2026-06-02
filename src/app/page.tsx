"use client";

import Header from "@/components/Header";
import InputForm from "@/components/InputForm";
import HistoryList from "@/components/HistoryList";

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-lg mx-auto px-4 pt-6 pb-20">
        {/* 标题区域 */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            买东西前 照一照
          </h1>
          <p className="text-sm text-gray-400">
            输入商品和价格，AI 帮你判断买贵了没有
          </p>
        </div>

        {/* 输入表单 */}
        <InputForm />

        {/* 历史记录 */}
        <HistoryList />

        {/* 底部信息 */}
        <div className="mt-12 text-center text-xs text-gray-300">
          数据仅供参考，不构成消费建议
        </div>
      </main>
    </>
  );
}
