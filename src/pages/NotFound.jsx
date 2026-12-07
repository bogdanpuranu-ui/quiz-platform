import { Link as RouterLink } from 'react-router-dom'
import { Button, Stack, Typography } from '@mui/material'

export default function NotFound() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4" component="h1">Page not found</Typography>
      <Typography color="text.secondary">The page you are looking for does not exist.</Typography>
      <Button component={RouterLink} to="/" variant="contained">Back to home</Button>
    </Stack>
  )
}