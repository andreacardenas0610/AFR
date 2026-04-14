import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Container, Typography, Grid, Card, CardMedia, CardContent, 
  Button, Box, Chip, Skeleton, Stack 
} from '@mui/material';

export const ApiCharacters = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Implementación exacta de la lógica de la foto pero con axios
        const res = await axios.get(`https://rickandmortyapi.com/api/character/?page=${page}`);
        setCharacters(res.data.results);
      } catch (err) {
        console.error("Error al traer datos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  return (
    <Container maxWidth="lg" sx={{ py: 10 }}>
      {/* CABECERA DINÁMICA */}
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" sx={{ mb: 6 }} spacing={2}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 900, color: '#0f172a' }}>
            Comunidad Rick & Morty
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Un ejemplo de integración de API externa para tu portafolio.
          </Typography>
        </Box>
        
        <Button 
          variant="contained" 
          size="large"
          onClick={() => setPage(page + 1)}
          sx={{ 
            bgcolor: '#10b981', 
            borderRadius: 3, 
            px: 4, 
            fontWeight: 800,
            '&:hover': { bgcolor: '#059669' } 
          }}
        >
          Siguiente Página ({page})
        </Button>
      </Stack>

      <Grid container spacing={3}>
        {loading ? (
          // Skeletons mientras carga (Efecto Pro)
          [...Array(8)].map((_, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Skeleton variant="rectangular" height={250} sx={{ borderRadius: 4 }} />
            </Grid>
          ))
        ) : (
          characters.map((char) => (
            <Grid item xs={12} sm={6} md={3} key={char.id}>
              <Card 
                elevation={0} 
                sx={{ 
                  borderRadius: 5, 
                  border: '1px solid #f1f5f9', 
                  transition: '0.3s',
                  '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={char.image}
                  alt={char.name}
                />
                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', fontSize: '1.1rem', mb: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {char.name}
                  </Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Chip 
                      label={char.status} 
                      size="small" 
                      sx={{ 
                        bgcolor: char.status === 'Alive' ? '#d1fae5' : '#fee2e2',
                        color: char.status === 'Alive' ? '#10b981' : '#ef4444',
                        fontWeight: 700
                      }} 
                    />
                    <Typography variant="caption" color="text.secondary">
                      {char.species}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Container>
  );
};