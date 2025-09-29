import React from 'react'
import Options from './Options'
import { useQuiz } from '../context/QuizContext'
import ProgressBar from './ProgressBar'

const Question = () => {

  const { questions , currentQuestion , finished } = useQuiz()


  if (finished) return null


  const current = questions[currentQuestion]

  




  return (
    <div className='border p-6 rounded shadow-md w-full max-w-md'>
      <ProgressBar />
      <h2 className='text-3xl font-bold mb-4'>{current.question}</h2>
      <Options options={current.options} />
    </div>
  )
}

export default Question