import { Link } from 'react-router'
import { Alert, Button } from '@mui/material'

export default function NotFound() {
  return (
    <>
      <title>הדף לא נמצא - מדריך טיולים</title>
      <Alert severity="warning">404 - הדף לא נמצא</Alert>
      <Button component={Link} to="/">לדף הבית</Button>
    </>
  )
}