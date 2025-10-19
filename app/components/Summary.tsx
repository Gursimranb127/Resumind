import ScoreGauge from "./ScoreGauge"

type ScoreBadgeProps = {
  score: number
}

const ScoreBadge = ({ score }: ScoreBadgeProps) => {
  let label = "Needs work"
  let color = "bg-red-100 text-red-700"

  if (score > 70) {
    label = "Strong"
    color = "bg-green-100 text-green-700"
  } else if (score > 49) {
    label = "Good"
    color = "bg-yellow-100 text-yellow-700"
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${color}`}
    >
      {label}
    </span>
  )
}


const Category=({title, score}:{title: string, score: number})=>{
  const textColor= score>70?'text-green-600':
    score>49? 'text-yellow-600': 'text-red-600'
  return(
    <div className="resume-summary">
      <div className="category">
        <div className="flex flex-row gap-2 items-center justify-center ">
          <p className="text-2xl">{title}</p>
          <ScoreBadge score={score}/>
        </div>
        <p className="text-2xl">
          <span className={textColor}>{score}</span>/100
        </p>
      </div>
    </div>
  )
}

const Summary = ({feedback}:{feedback:Feedback}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md w-full">
      <div className="flex flex-row items-center p-4 gap-8 ">
        <ScoreGauge score={feedback.overallScore} />

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">Your Resume Score</h2>
          <p className="text-sm text-gray-600">This score is based on the statements listed below</p>
        </div>
      </div>
      <Category title="Tone & Style" score={feedback.toneAndStyle.score}/>
      <Category title="Content" score={feedback.content.score}/>
      <Category title="Structure" score={feedback.structure.score}/>
      <Category title="Skills" score={feedback.skills.score}/>
    </div>
  )
}

export default Summary
