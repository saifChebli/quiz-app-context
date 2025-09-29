import React from 'react'
import { useQuiz } from '../context/QuizContext'

const Options = ({ options }) => {

  const { answerQuestion } = useQuiz()

  return (
    <div className='flex flex-col gap-3'>
      {
        options.map((option , index) => (
           <button 
            className='px-4 py-2 border rounded hover:bg-indigo-500 hover:text-white'
            key={index}
            onClick={() => answerQuestion(option)}
            >
              {option}
            </button>
        ))
      }
     
    </div>
  )
}

export default Options