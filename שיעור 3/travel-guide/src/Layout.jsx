import { NavLink, Outlet } from 'react-router'
import { AppBar, Toolbar, Button, Container } from '@mui/material'

const linkStyle = {
  '&.active': { fontWeight: 'bold', textDecoration: 'underline' }
}

export default function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={NavLink} to="/" end sx={linkStyle}>
            בית
          </Button>
          <Button color="inherit" component={NavLink} to="/sites" sx={linkStyle}>
            אתרים
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </>
  )
}