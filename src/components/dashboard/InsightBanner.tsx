export default function InsightBanner({ text }: { text: string }) {
  return (
    <div className="bg-green-50 border h-fit border-green-200 p-6 rounded-2xl">
      <h4 className="font-semibold text-green-700">AI Insight of the Day</h4>
      <p className="text-sm mt-2 text-green-700">{text}</p>
    </div>
  )
}