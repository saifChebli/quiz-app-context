import React from 'react'
import Question from './components/Question'
import Result from './components/Result'
import { QuizProvider } from './context/QuizContext'

const App = () => {
  return (
    <QuizProvider>
      <div className='h-screen bg-gray-100 flex flex-col items-center justify-center p-4 gap-4'>
        <Question />
        <Result />
      </div>
    </QuizProvider>
  )
}

export default App