import React from "react"

type Suggestion = {
  type: "good" | "improve"
  tip: string
}

type AtsProps = {
  score: number
  suggestions: Suggestion[]
}

const Ats: React.FC<AtsProps> = ({ score, suggestions }) => {
  const bgGradient =
    score > 69
      ? "bg-gradient-to-br from-green-100 to-gray-200"
      : score > 49
      ? "bg-gradient-to-br from-yellow-100 to-gray-200"
      : "bg-gradient-to-br from-red-100 to-gray-200"

  const iconSrc =
    score > 69
      ? "/icons/ats-good.svg"
      : score > 49
      ? "/icons/ats-warning.svg"
      : "/icons/ats-bad.svg"

  const headline =
    score > 69
      ? "Excellent performance!"
      : score > 49
      ? "Decent performance!"
      : "Needs improvement!"

  const description =
    score > 69
      ? "Your resume performs well in most ATS checks. Just a few optimizations could make it even stronger."
      : score > 49
      ? "Your resume passes basic ATS filters but could benefit from additional keyword alignment and structure refinement."
      : "Your resume may be missing important keywords or structure for ATS. Improving those can boost your match rate significantly."

  return (
    <div
      className={`${bgGradient} relative p-6 rounded-2xl shadow-lg border border-gray-300 max-w-xl mx-auto overflow-hidden`}
    >
      {/* optional subtle white overlay for text clarity */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none rounded-2xl" />

      <div className="relative z-10 flex flex-col gap-5">
        {/* --- Top Section --- */}
        <div className="flex items-center gap-4">
          <img src={iconSrc} alt="ATS status" className="w-12 h-12" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              ATS Score - {score}/100
            </h2>
            <p className="text-gray-800 text-base">{headline}</p>
          </div>
        </div>

        {/* --- Description --- */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Summary</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            {description}
          </p>
        </div>

        {/* --- Suggestions --- */}
        {suggestions && suggestions.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-lg font-semibold text-gray-900">
              Suggestions
            </h4>
            {suggestions.map((s, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 p-3 rounded-lg ${
                  s.type === "good"
                    ? "bg-green-50 border border-green-200"
                    : "bg-yellow-50 border border-yellow-200"
                }`}
              >
                <img
                  src={s.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
                  alt={s.type === "good" ? "check" : "warning"}
                  className="w-5 h-5 mt-0.5"
                />
                <p className="text-sm text-gray-800">{s.tip}</p>
              </div>
            ))}
          </div>
        )}

        {/* --- Closing line --- */}
        <p className="text-sm text-gray-800 italic text-center mt-6">
          Keep refining your resume — every small improvement increases your visibility to employers!
        </p>
      </div>
    </div>
  )
}

export default Ats

