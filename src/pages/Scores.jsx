import { Link as RouterLink } from 'react-router-dom'
import {
  Alert, Box, Button, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from '@mui/material'
import useLocalStorage from '../hooks/useLocalStorage'

function AttemptsTable({ title, rows }) {
  return (
    <Box component="section">
      <Typography variant="h6" component="h2" gutterBottom>{title}</Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small" aria-label={title}>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Difficulty</TableCell>
              <TableCell align="right">Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((a) => (
              <TableRow key={a.id}>
                <TableCell>{new Date(a.date).toLocaleDateString()}</TableCell>
                <TableCell>{a.category}</TableCell>
                <TableCell sx={{ textTransform: 'capitalize' }}>{a.difficulty}</TableCell>
                <TableCell align="right">{a.correct}/{a.total} ({a.percent}%)</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default function Scores() {
  const [attempts, setAttempts] = useLocalStorage('quiz.attempts', [])

  const best = [...attempts]
    .sort((a, b) => b.percent - a.percent || b.total - a.total)
    .slice(0, 5)
  const recent = attempts.slice(0, 10)

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">Scores</Typography>

      {attempts.length === 0 ? (
        <Alert severity="info" action={<Button component={RouterLink} to="/" color="inherit" size="small">Start</Button>}>
          No attempts yet. Finish a quiz to see your scores here.
        </Alert>
      ) : (
        <>
          <AttemptsTable title="High scores" rows={best} />
          <AttemptsTable title="Recent attempts" rows={recent} />
          <Button color="error" onClick={() => setAttempts([])} sx={{ alignSelf: 'flex-start' }}>
            Clear history
          </Button>
        </>
      )}
    </Stack>
  )
}