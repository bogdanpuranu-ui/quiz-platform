import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  Box, Button, Chip, FormControl, FormControlLabel, FormLabel,
  LinearProgress, Paper, Radio, RadioGroup, Stack, Typography,
} from '@mui/material'
import { useQuiz } from '../QuizContext'
import useCountdown from '../hooks/useCountdown'

const SECONDS = 20

function Question({ question, index, total, timed, onSubmit }) {
  const [choice, setChoice] = useState('')

  const submit = () => onSubmit(choice === '' ? -1 : Number(choice))
  const left = useCountdown(SECONDS, timed, submit)

  return (
    <Stack spacing={3}>
      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="h6" component="h1">
            Question {index + 1} of {total}
          </Typography>
          {timed && (
            <Chip
              role="timer"
              aria-label={`${left} seconds left`}
              label={`${left}s`}
              color={left <= 5 ? 'error' : 'default'}
              variant="outlined"
            />
          )}
        </Stack>
        <LinearProgress
          variant="determinate"
          value={(index / total) * 100}
          aria-label="Quiz progress"
          sx={{ height: 8, borderRadius: 4 }}
        />
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
        <Chip label={question.category} size="small" sx={{ mb: 2 }} />
        <FormControl component="fieldset" fullWidth>
          <FormLabel
            component="legend"
            focused={false}
            sx={{ color: 'text.primary', fontSize: '1.2rem', fontWeight: 600, mb: 2 }}
          >
            {question.question}
          </FormLabel>
          <RadioGroup name="answer" value={choice} onChange={(e) => setChoice(e.target.value)}>
            {question.options.map((option, i) => (
              <Paper
                key={i}
                variant="outlined"
                sx={{
                  mb: 1,
                  px: 1.5,
                  borderColor: String(i) === choice ? 'primary.main' : 'divider',
                  bgcolor: String(i) === choice ? 'action.hover' : 'background.paper',
                }}
              >
                <FormControlLabel
                  value={String(i)}
                  control={<Radio />}
                  label={option}
                  sx={{ width: '100%', m: 0, py: 0.5 }}
                />
              </Paper>
            ))}
          </RadioGroup>
        </FormControl>
      </Paper>

      <Button variant="contained" size="large" disabled={choice === ''} onClick={submit}>
        {index + 1 === total ? 'Finish' : 'Next'}
      </Button>
    </Stack>
  )
}

export default function Quiz() {
  const { state, dispatch } = useQuiz()

  if (state.status === 'idle') return <Navigate to="/" replace />
  if (state.status === 'finished') return <Navigate to="/results" replace />

  return (
    <Question
      key={state.index}
      question={state.questions[state.index]}
      index={state.index}
      total={state.questions.length}
      timed={state.settings.timed}
      onSubmit={(choice) => dispatch({ type: 'submit', choice })}
    />
  )
}