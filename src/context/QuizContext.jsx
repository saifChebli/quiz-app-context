import { createContext , useContext , useState , useEffect } from 'react'


const questions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris"
  },
  {
    id: 2,
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    id: 3,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    id: 4,
    question: "Who wrote 'Hamlet'?",
    options: ["William Shakespeare", "Charles Dickens", "Leo Tolstoy", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    id: 5,
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    answer: "100°C"
  },
  {
    id: 6,
    question: "Which element has the chemical symbol 'O'?",
    options: ["Oxygen", "Gold", "Silver", "Iron"],
    answer: "Oxygen"
  },
  {
    id: 7,
    question: "What year did the first man land on the moon?",
    options: ["1965", "1969", "1972", "1959"],
    answer: "1969"
  },
  {
    id: 8,
    question: "Which ocean is the largest?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific"
  },
  {
    id: 9,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent Van Gogh", "Claude Monet", "Leonardo da Vinci", "Pablo Picasso"],
    answer: "Leonardo da Vinci"
  },
  {
    id: 10,
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: "2"
  },
  {
    id: 11,
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "South Korea", "Japan", "Thailand"],
    answer: "Japan"
  },
  {
    id: 12,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    answer: "Diamond"
  },
  {
    id: 13,
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
    answer: "Carbon Dioxide"
  },
  {
    id: 14,
    question: "Who is the author of 'Harry Potter' series?",
    options: ["J.R.R. Tolkien", "J.K. Rowling", "Stephen King", "George R.R. Martin"],
    answer: "J.K. Rowling"
  },
  {
    id: 15,
    question: "What is the main ingredient in traditional Japanese miso soup?",
    options: ["Tofu", "Miso paste", "Seaweed", "Rice"],
    answer: "Miso paste"
  },
  {
    id: 16,
    question: "Which country won the FIFA World Cup in 2018?",
    options: ["Germany", "Brazil", "France", "Argentina"],
    answer: "France"
  },
  {
    id: 17,
    question: "What is H2O more commonly known as?",
    options: ["Salt", "Water", "Hydrogen peroxide", "Oxygen"],
    answer: "Water"
  },
  {
    id: 18,
    question: "What is the currency of the United Kingdom?",
    options: ["Dollar", "Euro", "Pound Sterling", "Yen"],
    answer: "Pound Sterling"
  },
  {
    id: 19,
    question: "Which continent is the Sahara Desert located on?",
    options: ["Asia", "Africa", "Australia", "South America"],
    answer: "Africa"
  },
  {
    id: 20,
    question: "Which device is used to measure temperature?",
    options: ["Barometer", "Thermometer", "Odometer", "Anemometer"],
    answer: "Thermometer"
  }
];


const QuizContext = createContext()


export const QuizProvider = ({ children }) => {

    const [currentQuestion , setCurrentQuestion] = useState(0)
    const [score , setScore] = useState(0)
    const [finished , setFinished] = useState(false)
    const [time , setTime] = useState(10) // 10 seconds per question


    // Timer Logic

    useEffect(() => {

      if (finished) return

      if(time === 0){
        nextQuestion()
        return
      }

      const timer = setTimeout(() => {
        setTime(time - 1)
      } , 1000) // logic inside useTimeout will be executed after 1 second


      return () => clearTimeout(timer)

    },[time , false])



    
    
    
    
    
    const nextQuestion = () => {
      const next = currentQuestion + 1
      if(next >= questions.length){
        setFinished(true)
      }else{
        setCurrentQuestion(next)
        setTime(10) // reset timer for next question
      }
    }

    const answerQuestion = (option) => {
        if(questions[currentQuestion].answer === option){
            setScore(score + 1)
        }
        nextQuestion()
        // const nextQuestion = currentQuestion + 1
        // if(nextQuestion >= questions.length){
        //     setFinished(true)
        // }else{
        //     setCurrentQuestion(nextQuestion)
        //     setTime(10)
        // }
    }

    const resetQuiz = () => {
        setCurrentQuestion(0)
        setScore(0)
        setFinished(false)
        setTime(10)
    }




    return (
        <QuizContext.Provider value={{ questions , currentQuestion , finished , score , time , answerQuestion , resetQuiz}}>
            {children}
        </QuizContext.Provider>
    )
}


export const useQuiz = () => useContext(QuizContext)