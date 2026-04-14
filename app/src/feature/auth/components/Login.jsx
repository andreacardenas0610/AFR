import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Paper, Alert, Link, Fade } from '@mui/material';

// CORRECCIÓN: Importamos los servicios desde la ruta correcta
import { loginUser, registerUser } from '../services/authApi';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 
    setMsg('');

    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres");
      return;
    }

    const userData = { 
      email: email.trim(), 
      password: password.trim() 
    };
    
    try {
      // CORRECCIÓN: Usamos las funciones del servicio en lugar de axios.post directo
      let res;
      if (isRegister) {
        res = await registerUser(userData);
        setMsg("Registro exitoso. ¡Inicia sesión!");
        setIsRegister(false);
        setEmail('');
        setPassword('');
      } else {
        res = await loginUser(userData);
        // Guardamos la sesión (res.data suele contener la respuesta del servidor)
        localStorage.setItem('userSession', JSON.stringify(res.data.user || res.data));
        navigate('/dashboard');
      }
    } catch (err) {
      // Manejo de errores simplificado
      setError(err.response?.data?.message || "Error de conexión con el servidor");
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#f0f2f5' }}>
      <Fade in={true} timeout={800}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 400 }}>
          <Typography variant="h5" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
            {isRegister ? 'Crear Cuenta' : 'AhorraFacil'}
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Email" margin="normal" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} required />
            <Button fullWidth variant="contained" type="submit" sx={{ mt: 3, bgcolor: '#0f172a' }}>
              {isRegister ? 'Registrarme' : 'Entrar'}
            </Button>
          </form>
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Link component="button" variant="body2" onClick={() => {
                setIsRegister(!isRegister);
                setError('');
                setMsg('');
            }}>
              {isRegister ? "¿Ya tienes cuenta? Logueate" : "¿No tienes cuenta? Regístrate"}
            </Link>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
};

export default Login;