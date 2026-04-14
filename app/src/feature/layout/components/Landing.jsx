import React from 'react';
import { 
  Container, Typography, Button, Stack, Box, Grid, Paper, Avatar, Modal, Fade, IconButton 
} from '@mui/material';
import { Link } from 'react-router-dom';

// Iconos
import ShieldMoonIcon from '@mui/icons-material/ShieldMoon';
import GroupsIcon from '@mui/icons-material/Groups';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import CloseIcon from '@mui/icons-material/Close';
import GitHubIcon from '@mui/icons-material/GitHub';

const Landing = ({ openRick, setOpenRick }) => {

  const features = [
    { 
      title: 'Seguridad de Grado Bancario', 
      desc: 'Tus datos financieros están encriptados y protegidos.', 
      icon: <ShieldMoonIcon sx={{ fontSize: 40 }} />, 
      color: '#6366f1' 
    },
    { 
      title: 'Cuentas Compartidas', 
      desc: 'Sincroniza tus finanzas en tiempo real con tu pareja o familiares.', 
      icon: <GroupsIcon sx={{ fontSize: 40 }} />, 
      color: '#a855f7' 
    },
    { 
      title: 'Inteligencia Financiera', 
      desc: 'Obtén reportes detallados y gráficos automáticos de tus gastos.', 
      icon: <QueryStatsIcon sx={{ fontSize: 40 }} />, 
      color: '#10b981' 
    }
  ];

  const testimonios = [
    { 
      nombre: 'Laura Benítez', 
      rol: 'Madre y Emprendedora', 
      comentario: '"Increíble. Logré reducir mis gastos un 30%."', 
      foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' 
    },
    { 
      nombre: 'Andrés Martínez', 
      rol: 'Freelance Tech', 
      comentario: '"Las alertas me salvaron de gastar de más."', 
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' 
    },
    { 
      nombre: 'Camila Ríos', 
      rol: 'Estudiante', 
      comentario: '"La interfaz es intuitiva y moderna."', 
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' 
    }
  ];

  const gradientText = {
    background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #10b981 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block'
  };

  return (
    <Box sx={{ bgcolor: '#fafafa', minHeight: '100vh', color: '#1e293b', overflowX: 'hidden' }}>
      
      {/* 1. HERO SECTION */}
      <Box sx={{ 
        background: 'radial-gradient(circle at 70% 20%, rgba(99, 102, 241, 0.1) 0%, rgba(255, 255, 255, 0) 50%)',
        pt: { xs: 8, md: 20 }, 
        pb: { xs: 8, md: 15 } 
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            {/* CORRECCIÓN: Se elimina el atributo booleano 'item' para evitar el error de consola */}
            <Grid xs={12}>
              <Stack spacing={3} sx={{ alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
                <Typography variant="overline" sx={{ fontWeight: 800, color: '#6366f1', letterSpacing: { xs: 1, md: 3 } }}>
                  Gestión Financiera Inteligente
                </Typography>
                <Typography variant="h1" sx={{ 
                  fontWeight: 900, 
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '6rem' }, 
                  lineHeight: 1.1, 
                  letterSpacing: { xs: -1, md: -3 } 
                }}>
                  Domina tu <span style={gradientText}>dinero</span>,<br /> diseña tu futuro.
                </Typography>
                <Typography variant="h6" sx={{ color: '#64748b', maxWidth: '650px', fontWeight: 500, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
                  AhorraFacil unifica tus cuentas, presupuestos y metas en una plataforma intuitiva.
                </Typography>
                
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 3, width: { xs: '100%', sm: 'auto' } }}>
                  <Button 
                    variant="contained" 
                    size="large" 
                    href="https://github.com/andreacardenas0610/AhorraFacil" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    startIcon={<GitHubIcon />}
                    sx={{ bgcolor: '#0f172a', py: 2, px: 6, borderRadius: 4, fontWeight: 800, textTransform: 'none', '&:hover': { bgcolor: '#334155' } }}
                  >
                    Ver en GitHub
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="large" 
                    component={Link} 
                    to="/pricing"
                    sx={{ color: '#0f172a', borderColor: '#e2e8f0', py: 2, px: 6, borderRadius: 4, fontWeight: 700, textTransform: 'none' }}
                  >
                    Explorar Planes
                  </Button>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2. FEATURES SECTION */}
      <Box sx={{ bgcolor: '#ffffff', py: { xs: 8, md: 15 }, borderTop: '1px solid #f1f5f9' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {features.map((item, index) => (
              /* CORRECCIÓN: Eliminado atributo 'item' */
              <Grid xs={12} sm={6} md={4} key={index}>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 7, border: '1px solid #f1f5f9', height: '100%' }}>
                  <Box sx={{ color: item.color, mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>{item.title}</Typography>
                  <Typography variant="body1" sx={{ color: '#64748b', fontSize: '0.95rem' }}>{item.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 3. TESTIMONIALS */}
      <Box sx={{ py: { xs: 8, md: 15 }, background: 'linear-gradient(180deg, #ffffff 0%, #fafafa 100%)' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" sx={{ fontWeight: 900, mb: { xs: 4, md: 8 }, fontSize: { xs: '1.75rem', md: '2.125rem' } }}>
            Confían en AhorraFacil
          </Typography>
          <Grid container spacing={3}>
            {testimonios.map((t, index) => (
              /* CORRECCIÓN: Eliminado atributo 'item' */
              <Grid xs={12} sm={6} md={4} key={index}>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 8, border: '1px solid #f1f5f9', textAlign: 'center', height: '100%' }}>
                  <Avatar src={t.foto} sx={{ width: 70, height: 70, mx: 'auto', mb: 2 }} />
                  <Typography variant="h6" fontWeight={800} sx={{ fontSize: '1.1rem' }}>{t.nombre}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{t.rol}</Typography>
                  <Typography variant="body2" fontStyle="italic" sx={{ fontSize: '0.9rem' }}>{t.comentario}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. MODAL SIMPLE (RICK & MORTY) */}
      <Modal open={openRick} onClose={() => setOpenRick(false)} closeAfterTransition>
        <Fade in={openRick}>
          <Box sx={{ 
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: { xs: '90%', sm: 400 },
            bgcolor: 'white', p: 4, borderRadius: 6, boxShadow: 24, textAlign: 'center', outline: 'none'
          }}>
            <IconButton aria-label="cerrar" onClick={() => setOpenRick(false)} sx={{ position: 'absolute', right: 8, top: 8 }}><CloseIcon /></IconButton>
            <Typography variant="h6" fontWeight={900} mb={2}>¡Bienvenido al Multiverso!</Typography>
            <Typography variant="body2" color="text.secondary">
              Has descubierto un portal secreto. Puedes ver todos los personajes en la sección correspondiente del menú superior.
            </Typography>
            <Button variant="contained" component={Link} to="/RickMorty" onClick={() => setOpenRick(false)} sx={{ mt: 3, borderRadius: 3, bgcolor: '#6366f1', textTransform: 'none' }}>
              Ir a Rick & Morty
            </Button>
          </Box>
        </Fade>
      </Modal>

    </Box>
  );
};

export default Landing;