import React, { useState, memo } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Box, Container, 
  Grid, Link as MuiLink, IconButton, Drawer, List, 
  ListItem, ListItemButton, ListItemText 
} from '@mui/material'; 
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth2 from '../../../hooks/useAuth'; 

// --- FOOTER OPTIMIZADO ---
const Footer = memo(() => {
  const brandDark = '#1e293b';
  const brandPurple = '#6d28d9';

  return (
    <Box 
      component="footer" 
      sx={{ 
        backgroundColor: '#ffffff', 
        color: brandDark, 
        py: 4, 
        borderTop: '1px solid #e2e8f0',
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
          {/* En MUI v5+ se recomienda no usar 'item' si usas Grid v2 o pasar props directamente */}
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 900 }}>
              AhorraFacil 💰
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              Domina tu dinero, diseña tu futuro.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={8} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
            <Box sx={{ 
              display: 'flex', 
              gap: 3, 
              justifyContent: { xs: 'center', md: 'flex-end' }, 
              mb: { xs: 1, md: 0 } 
            }}>
              <MuiLink href="#" underline="none" rel="noopener" sx={{ fontSize: '0.8rem', color: '#64748b', '&:hover': { color: brandPurple } }}>Privacidad</MuiLink>
              <MuiLink href="#" underline="none" rel="noopener" sx={{ fontSize: '0.8rem', color: '#64748b', '&:hover': { color: brandPurple } }}>Términos</MuiLink>
              <MuiLink href="#" underline="none" rel="noopener" sx={{ fontSize: '0.8rem', color: '#64748b', '&:hover': { color: brandPurple } }}>Soporte</MuiLink>
            </Box>
            <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 1 }}>
              © {new Date().getFullYear()} Todos los derechos reservados.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
});

// --- NAVBAR OPTIMIZADO ---
const Navbar = ({ onOpenRick }) => {
  const { user, logout } = useAuth2();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const brandDark = '#1e293b'; 
  const brandPurple = '#6d28d9'; 
  const isDashboard = location.pathname === '/dashboard';

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const drawer = (
    <Box sx={{ textAlign: 'center', p: 2 }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: 900 }}>AhorraFacil 💰</Typography>
      <List>
        {!isDashboard && (
          <>
            <ListItem disablePadding>
              <ListItemButton onClick={() => { navigate('/'); setMobileOpen(false); }}>
                <ListItemText primary="Inicio" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => { navigate('/pricing'); setMobileOpen(false); }}>
                <ListItemText primary="Planes" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => { onOpenRick(); setMobileOpen(false); }}>
                {/* CORRECCIÓN: Se inyecta Typography directamente en primary para evitar errores de DOM */}
                <ListItemText 
                  primary={
                    <Typography sx={{ color: brandPurple, fontWeight: 'bold' }}>
                      Rick & Morty
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
          </>
        )}
        <ListItem disablePadding>
          <ListItemButton onClick={user || isDashboard ? handleLogout : () => navigate('/login')}>
             <ListItemText 
               primary={
                 <Typography sx={{ color: (user || isDashboard) ? '#ef4444' : brandDark }}>
                   {user || isDashboard ? "Cerrar Sesión" : "Acceder"}
                 </Typography>
               }
             />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#ffffff', color: brandDark, boxShadow: 'none', borderBottom: '1px solid #e2e8f0' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', px: { xs: 2, md: 10 } }}>
          <Typography variant="h6" onClick={() => navigate('/')} sx={{ fontWeight: 900, cursor: 'pointer' }}>
            AhorraFacil 💰
          </Typography>
          
          <IconButton
            color="inherit"
            aria-label="abrir menú"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
            {!isDashboard && (
              <>
                <Button component={Link} to="/" sx={{ color: brandDark, textTransform: 'none', fontWeight: 600 }}>Inicio</Button>
                <Button component={Link} to="/pricing" sx={{ color: brandDark, textTransform: 'none', fontWeight: 600 }}>Planes</Button>
                <Button onClick={onOpenRick} sx={{ color: brandPurple, textTransform: 'none', fontWeight: 800 }}>Rick & Morty</Button>
              </>
            )}
            
            <Button 
              onClick={user || isDashboard ? handleLogout : () => navigate('/login')}
              variant={(user || isDashboard) ? "text" : "contained"}
              sx={{ 
                color: (user || isDashboard) ? '#ef4444' : 'white',
                backgroundColor: (user || isDashboard) ? '#f1f5f9' : brandDark,
                textTransform: 'none', 
                fontWeight: 600,
                px: 2,
                '&:hover': { backgroundColor: (user || isDashboard) ? '#fee2e2' : '#0f172a' }
              }}
            >
              {user || isDashboard ? "Cerrar sesión" : "Acceder"}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export { Footer };
export default Navbar;