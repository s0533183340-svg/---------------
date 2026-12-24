import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { List, ListItemButton, ListItemText, TextField, Button,
         Alert, CircularProgress, Box } from '@mui/material'

export default function SitesList() {
  const [sites, setSites] = useState([])
  const [status, setStatus] = useState('loading')
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const q = searchParams.get('q') || ''

  useEffect(() => {
    fetch('https://adi-teacher-api.onrender.com/sites')
      .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(data => {
        setSites(data)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  const filtered = sites.filter(site => site.name.includes(q))

  function handleSearch(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('search').trim()
    setSearchParams(text ? { q: text } : {})
  }

  function goRandom() {
    const i = Math.floor(Math.random() * sites.length)
    navigate(`/sites/${sites[i].id}`)
  }

  return (
    <>
      <title>כל האתרים - מדריך טיולים</title>

      {status === 'loading' && (
        <Box><CircularProgress size={20} /> טוען...</Box>
      )}

      {status === 'error' && (
        <Alert severity="error">הטעינה נכשלה</Alert>
      )}

      {status === 'ok' && (
        <>
          <Button variant="outlined" onClick={goRandom} disabled={sites.length === 0}>
            אתר אקראי
          </Button>

          <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', gap: 1, mt: 2 }}>
            <TextField name="search" label="חיפוש אתר" defaultValue={q} key={q} fullWidth />
            <Button type="submit" variant="contained">חיפוש</Button>
          </Box>

          {filtered.length === 0 ? (
            <Alert severity="info">לא נמצאו אתרים</Alert>
          ) : (
            <List>
              {filtered.map(site => (
                <ListItemButton key={site.id} component={Link} to={`/sites/${site.id}`}>
                  <ListItemText primary={site.name} />
                </ListItemButton>
              ))}
            </List>
          )}
        </>
      )}
    </>
  )
}