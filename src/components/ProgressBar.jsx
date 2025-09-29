import React from 'react'
import { useQuiz } from '../context/QuizContext'

const ProgressBar = () => {

    const { time , currentQuestion , questions } = useQuiz()

    const progress = ( (currentQuestion + 1) / questions.length) * 100 


  return (
    <div className='w-full max-w-md mb-4'>
        <div className='bg-gray-300 h-3 rounded'>
            <div 
              className='bg-indigo-500 h-3 rounded transition-all duration-300 relative'
              style={{width : `${progress}%`}}
            />
             <p className=' absolute'>{progress.toFixed(0)}%</p>   
        </div>
        <p className='text-right text-sm mt-1'>Time Left : {time}s </p>
    </div>
  )
}

export default ProgressBar