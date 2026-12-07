import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Box, Button, FormControlLabel, MenuItem, Paper, Stack, Switch, TextField, Typography } from '@mui/material'
import questions from '../data/questions.json'
import { useQuiz } from '../QuizContext'

const ALL = 'All categories'
const CATEGORIES = [ALL, ...new Set(questions.map((q) => q.category))]
const DIFFICULTIES = ['Mixed', 'easy', 'medium', 'hard']
const LENGTHS = [5, 10]

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function Home() {
  const { dispatch } = useQuiz()
  const navigate = useNavigate()
  const [form, setForm] = useState({ category: ALL, difficulty: 'Mixed', length: 5, timed: true })

  const pool = useMemo(
    () =>
      questions.filter(
        (q) =>
          (form.category === ALL || q.category === form.category) &&
          (form.difficulty === 'Mixed' || q.difficulty === form.difficulty)
      ),
    [form.category, form.difficulty]
  )
  const total = Math.min(form.length, pool.length)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (total === 0) return
    dispatch({
      type: 'start',
      id: Date.now(),
      settings: { category: form.category, difficulty: form.difficulty, timed: form.timed, total },
      questions: shuffle(pool).slice(0, total),
    })
    navigate('/quiz')
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 4 } }}>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              Start a quiz
            </Typography>
            <Typography color="text.secondary">
              Pick a category, difficulty and length, then answer one question at a time.
            </Typography>
          </Box>

          <TextField select fullWidth label="Category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </TextField>

          <TextField select fullWidth label="Difficulty" name="difficulty" value={form.difficulty} onChange={handleChange}>
            {DIFFICULTIES.map((d) => (
              <MenuItem key={d} value={d} sx={{ textTransform: 'capitalize' }}>{d}</MenuItem>
            ))}
          </TextField>

          <TextField select fullWidth label="Number of questions" name="length" value={form.length} onChange={handleChange}>
            {LENGTHS.map((n) => (
              <MenuItem key={n} value={n}>{n} questions</MenuItem>
            ))}
          </TextField>

          <FormControlLabel
            control={
              <Switch
                checked={form.timed}
                onChange={(e) => setForm((f) => ({ ...f, timed: e.target.checked }))}
              />
            }
            label="Timer (20 seconds per question)"
          />

          {pool.length === 0 && <Alert severity="error">No questions match this selection.</Alert>}
          {pool.length > 0 && total < form.length && (
            <Alert severity="info">Only {total} questions are available for this selection.</Alert>
          )}

          <Button type="submit" variant="contained" size="large" disabled={total === 0}>
            Start quiz ({total} questions)
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}