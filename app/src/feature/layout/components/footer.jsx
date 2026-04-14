import React, { memo } from 'react';
import { Box, Container, Typography, Grid, Link, IconButton } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Footer = memo(() => {
  const brandDark = '#1e293b'; 
  const brandPurple = '#6d28d9'; 

  return (
    <Box 
      component="footer" 
      sx={{ 
        backgroundColor: '#ffffff', 
        color: brandDark, 
        py: 6, 
        borderTop: '1px solid #e2e8f0',
        mt: 'auto' 
      }}
    >
      <Container maxWidth="lg">
        {/* Usamos sx para el layout del container */}
        <Grid container spacing={4} sx={{ justifyContent: 'space-between' }}>
          
          {/* SECCIÓN LOGO Y DESCRIPCIÓN - Eliminamos la prop booleana 'item' */}
          <Grid xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>
              AhorraFacil 💰
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', maxWidth: '300px' }}>
              La mejor herramienta para gestionar tus finanzas personales con estilo y simplicidad.
            </Typography>
          </Grid>

          {/* SECCIÓN ENLACES RÁPIDOS - Eliminamos la prop booleana 'item' */}
          <Grid xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2, color: brandPurple }}>
              Navegación
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/" underline="none" sx={{ color: '#64748b', '&:hover': { color: brandDark } }}>Inicio</Link>
              <Link href="/pricing" underline="none" sx={{ color: '#64748b', '&:hover': { color: brandDark } }}>Planes</Link>
            </Box>
          </Grid>

          {/* SECCIÓN LEGAL/REDES - Eliminamos la prop booleana 'item' */}
          <Grid xs={6} md={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2, color: brandPurple }}>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" aria-label="github" sx={{ color: brandDark }}>
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" aria-label="linkedin" sx={{ color: brandDark }}>
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Box>
            <Typography variant="caption" sx={{ color: '#94a3b8', mt: 2, display: 'block' }}>
              Soporte: ayuda@ahorrafacil.com
            </Typography>
          </Grid>

        </Grid>

        {/* BARRA INFERIOR DE COPYRIGHT */}
        <Box 
          sx={{ 
            borderTop: '1px solid #f1f5f9', 
            mt: 4, 
            pt: 3, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center' 
          }}
        >
          <Typography variant="caption" sx={{ color: '#94a3b8', textAlign: 'center' }}>
            © {new Date().getFullYear()} AhorraFacil. Hecho con ❤️ para tu bolsillo.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
});

export default Footer;