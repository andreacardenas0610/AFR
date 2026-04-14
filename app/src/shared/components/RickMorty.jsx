import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Box, Avatar, Paper, 
  CircularProgress, TextField, InputAdornment 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';

const RickMorty = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await axios.get('https://rickandmortyapi.com/api/character/?page=1');
        setCharacters(res.data.results);
      } catch (error) { 
        console.error("Error al obtener personajes:", error); 
      } finally { 
        setLoading(false); 
      }
    };
    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pt: 10, pb: 10 }}>
      <Container maxWidth="xl">
        
        {/* Título y Buscador */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 4, color: '#1e293b', letterSpacing: '-1.5px' }}>
            Multiverso <span style={{ color: '#6366f1' }}>Explorador</span>
          </Typography>
          
          <Paper elevation={0} sx={{ p: 1, display: 'flex', maxWidth: 500, mx: 'auto', borderRadius: 10, border: '1px solid #e2e8f0' }}>
            <TextField 
              fullWidth 
              variant="standard" 
              placeholder="Buscar personajes..." 
              onChange={(e) => setSearchTerm(e.target.value)}
              // CORRECCIÓN: Usamos slotProps para evitar que 'InputProps' llegue al DOM como atributo
              slotProps={{
                input: {
                  disableUnderline: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ ml: 2, mr: 1, color: '#94a3b8' }} />
                    </InputAdornment>
                  ),
                }
              }}
              sx={{ px: 1 }}
            />
          </Paper>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress sx={{ color: '#6366f1' }} />
          </Box>
        ) : (
          /* CONTENEDOR FLEX: Grid de 5 columnas */
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '20px', 
            justifyContent: 'center' 
          }}>
            {filteredCharacters.map((char) => (
              <Paper 
                key={char.id} 
                sx={{ 
                  width: { xs: '100%', sm: '45%', md: 'calc(20% - 20px)' }, 
                  height: '380px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  p: 3, 
                  borderRadius: '50px', 
                  border: '1px solid #f1f5f9',
                  bgcolor: 'white',
                  boxShadow: 'none',
                  boxSizing: 'border-box',
                  transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': { 
                    transform: 'translateY(-10px)', 
                    border: '1px solid #6366f1',
                    boxShadow: '0 20px 25px -5px rgba(99, 102, 241, 0.1)'
                  }
                }}
              >
                
                {/* Imagen Circular */}
                <Avatar 
                  src={char.image} 
                  sx={{ 
                    width: 110, 
                    height: 110, 
                    mb: 3, 
                    border: '3px solid #6366f1',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />

                {/* Nombre: Altura fija para alineación */}
                <Box sx={{ 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  textAlign: 'center',
                  px: 1
                }}>
                  <Typography sx={{ 
                    fontWeight: 800, 
                    fontSize: '1.1rem',
                    color: '#0f172a',
                    lineHeight: 1.1,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {char.name}
                  </Typography>
                </Box>

                {/* Status: Badge al fondo */}
                <Box sx={{ mt: 'auto', pb: 1 }}>
                  <Box sx={{ 
                    px: 3, py: 0.6, 
                    borderRadius: 3, 
                    border: '1px solid',
                    borderColor: char.status === 'Alive' ? '#10b981' : char.status === 'Dead' ? '#ef4444' : '#94a3b8',
                    color: char.status === 'Alive' ? '#10b981' : char.status === 'Dead' ? '#ef4444' : '#64748b',
                    fontSize: '0.7rem', 
                    fontWeight: 900,
                    textTransform: 'uppercase'
                  }}>
                    {char.status}
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default RickMorty;