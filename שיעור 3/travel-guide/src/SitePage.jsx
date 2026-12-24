import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router'
import { Card, CardContent, Typography, Chip, Button,
         Alert, CircularProgress, Box } from '@mui/material'

export default function SitePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [site, setSite] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch(`https://adi-teacher-api.onrender.com/sites/${id}`)
      .then(res => {
        if (res.status === 404) {
          setStatus('notFound')
          return null
        }
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(data => {
        if (data) {
          setSite(data)
          setStatus('ok')
        }
      })
      .catch(() => setStatus('error'))
  }, [id])

  if (status === 'loading') {
    return <Box><CircularProgress size={20} /> טוען...</Box>
  }

  if (status === 'error') {
    return <Alert severity="error">הטעינה נכשלה</Alert>
  }

  if (status === 'notFound') {
    return (
      <>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <Alert severity="warning">האתר לא נמצא</Alert>
        <Button component={Link} to="/sites">לרשימה</Button>
      </>
    )
  }

  return (
    <>
      <title>{`${site.name} - מדריך טיולים`}</title>
      <Card>
        <CardContent>
          <Typography variant="h4">{site.name}</Typography>
          <Chip label={`אזור: ${site.area}`} color="primary" sx={{ my: 2 }} />
          <Typography sx={{ mb: 2 }}>{site.description}</Typography>
          <Button variant="contained" onClick={() => navigate(-1)}>חזרה</Button>
        </CardContent>
      </Card>
    </>
  )
}