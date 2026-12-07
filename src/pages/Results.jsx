import { useEffect } from 'react'
import { Link as RouterLink, Navigate } from 'react-router-dom'
import { Button, Chip, Paper, Stack, Typography } from '@mui/material'
import { useQuiz } from '../QuizContext'
import useLocalStorage from '../hooks/useLocalStorage'

export default function Results() {
  const { state, dispatch } = useQuiz()
  const [, setAttempts] = useLocalStorage('quiz.attempts', [])
  const { status, id, settings, questions, answers } = state

  const finished = status === 'finished'
  const total = questions.length
  const correct = questions.filter((q, i) => answers[i] === q.answer).length
  const percent = total ? Math.round((correct / total) * 100) : 0

  // Saved once per attempt: the updater ignores an id that is already stored
  useEffect(() => {
    if (!finished) return
    const attempt = {
      id,
      date: new Date().toISOString(),
      category: settings.category,
      difficulty: settings.difficulty,
      correct,
      total,
      percent,
    }
    setAttempts((prev) => (prev.some((a) => a.id === id) ? prev : [attempt, ...prev].slice(0, 50)))
  }, [finished, id, settings, correct, total, percent, setAttempts])

  if (!finished) return <Navigate to="/" replace />

  return (
    <Stack spacing={3}>
      <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1">Results</Typography>
        <Typography variant="h2" component="p" color="primary" fontWeight={700} sx={{ my: 1 }}>
          {percent}%
        </Typography>
        <Typography color="text.secondary">
          {correct} of {total} correct
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
          <Button variant="contained" onClick={() => dispatch({ type: 'reset' })}>
            Play again
          </Button>
          <Button component={RouterLink} to="/scores" variant="outlined">
            High scores
          </Button>
        </Stack>
      </Paper>

      <Typography variant="h5" component="h2">Review</Typography>

      {questions.map((q, i) => {
        const isCorrect = answers[i] === q.answer
        return (
          <Paper key={q.id} variant="outlined" sx={{ p: 2.5 }}>
            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                <Typography fontWeight={600}>{i + 1}. {q.question}</Typography>
                <Chip
                  size="small"
                  label={isCorrect ? 'Correct' : 'Incorrect'}
                  color={isCorrect ? 'success' : 'error'}
                />
              </Stack>
              <Typography variant="body2">
                Your answer: {answers[i] === -1 ? 'No answer (time ran out)' : q.options[answers[i]]}
              </Typography>
              {!isCorrect && (
                <Typography variant="body2">Correct answer: {q.options[q.answer]}</Typography>
              )}
              <Typography variant="body2" color="text.secondary">{q.explanation}</Typography>
            </Stack>
          </Paper>
        )
      })}
    </Stack>
  )
}