import { createContext, useContext, useReducer } from 'react'

const initialState = {
  status: 'idle', // idle | active | finished
  id: null,
  settings: null,
  questions: [],
  index: 0,
  answers: [], // answers[i] = chosen option index, or -1 when time ran out
}

function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return {
        status: 'active',
        id: action.id,
        settings: action.settings,
        questions: action.questions,
        index: 0,
        answers: [],
      }
    case 'submit': {
      if (state.status !== 'active') return state
      const answers = [...state.answers, action.choice]
      const isLast = state.index + 1 >= state.questions.length
      return {
        ...state,
        answers,
        index: isLast ? state.index : state.index + 1,
        status: isLast ? 'finished' : 'active',
      }
    }
    case 'reset':
      return initialState
    default:
      return state
  }
}

const QuizContext = createContext(null)

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <QuizContext.Provider value={{ state, dispatch }}>{children}</QuizContext.Provider>
}

export const useQuiz = () => useContext(QuizContext)