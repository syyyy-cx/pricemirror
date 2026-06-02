"use client";

interface Props {
  currentPrice: number;
  minPrice: number;
  maxPrice: number;
  verdict: string;
}

export default function PriceBar({
  currentPrice,
  minPrice,
  maxPrice,
  verdict,
}: Props) {
  // 计算显示范围：如果价格超出合理区间太多，扩展范围
  const displayMax = Math.max(maxPrice, currentPrice);
  const range = displayMax - minPrice || 1;
  const currentPercent = ((currentPrice - minPrice) / range) * 100;

  const barColor =
    verdict === "合理"
      ? "bg-emerald-500"
      : verdict === "偏高"
        ? "bg-amber-400"
        : "bg-red-500";

  const bgColor =
    verdict === "合理"
      ? "bg-emerald-50 border-emerald-200"
      : verdict === "偏高"
        ? "bg-amber-50 border-amber-200"
        : "bg-red-50 border-red-200";

  const labelColor =
    verdict === "合理"
      ? "text-emerald-700"
      : verdict === "偏高"
        ? "text-amber-700"
        : "text-red-700";

  return (
    <div className={`rounded-xl border ${bgColor} p-4`}>
      {/* 价格横条 */}
      <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden mb-3">
        {/* 合理区间底色 */}
        <div
          className="absolute h-full bg-emerald-200 rounded-full"
          style={{
            left: `${(minPrice / displayMax) * 100}%`,
            width: `${((maxPrice - minPrice) / displayMax) * 100}%`,
          }}
        />
        {/* 当前价格指针 */}
        <div
          className={`absolute top-0 w-4 h-4 rounded-full border-2 border-white shadow-md ${barColor} transition-all`}
          style={{
            left: `calc(${Math.min(currentPercent, 95)}% - 8px)`,
          }}
          title={`¥${currentPrice}`}
        />
      </div>

      {/* 价格标签 */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-500">¥{minPrice}</span>
        <div className="flex flex-col items-center">
          <span className={`text-lg font-bold ${labelColor}`}>
            ¥{currentPrice}
          </span>
          <span className="text-gray-400">你支付的价格</span>
        </div>
        <span className="text-gray-500">¥{displayMax}</span>
      </div>

      {/* 区间标识 */}
      <div className="flex justify-between mt-1 text-xs text-gray-400">
        <span>合理区间下限</span>
        <span>合理区间上限</span>
      </div>

      {/* 溢价比例 */}
      {currentPrice > maxPrice && (
        <div className="mt-2 text-center">
          <span className="text-sm font-medium text-red-500">
            超出合理区间上限{" "}
            {Math.round(((currentPrice - maxPrice) / maxPrice) * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
