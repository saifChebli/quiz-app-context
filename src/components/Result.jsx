import React from 'react'
import { useQuiz } from '../context/QuizContext'

const Result = () => {

  const { score , questions , finished , resetQuiz } = useQuiz()


  if (!finished) return null


  return (
    <div className='text-center bg-white rounded shadow-lg p-6 w-full max-w-md'>
      <h2 className='text-2xl font-bold mb-4'>Quiz Finished!</h2>
      <p className='mb-4'>Your Score : {score} / {questions.length}</p>
      <button 
        onClick={resetQuiz}
        className='px-4 py-2  bg-indigo-500 text-white rounded hover:bg-indigo-600'
      >
        Restart Quiz
      </button>
    </div>
  )
}

export default Result