import { NavLink, Route, Routes } from 'react-router-dom'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import Scores from './pages/Scores'
import NotFound from './pages/NotFound'

const navSx = { '&.active': { bgcolor: 'action.selected' } }

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" component="span" fontWeight={700} sx={{ flexGrow: 1 }}>
            Quiz Platform
          </Typography>
          <Button component={NavLink} to="/" end sx={navSx}>Home</Button>
          <Button component={NavLink} to="/scores" sx={navSx}>Scores</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/scores" element={<Scores />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </Box>
  )
}