import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';

const HomePagept = () => {
  return (
    <Container sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
      <Paper
        elevation={6}
        sx={{
          padding: 4,
          borderRadius: 4,
          color: 'white',
          maxWidth: 400,
          textAlign: 'center',
          // Aquí aplicamos tu degradado
          background: '#3ac976',
          backgroundImage: 'linear-gradient(132deg, rgba(58, 201, 118, 0.8) 17%, rgba(154, 88, 252, 0.83) 81%)',
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          ¡Hola!
        </Typography>
        <Typography variant="body1">
          Este componente utiliza el fondo degradado que solicitaste mediante la propiedad SX de Material UI.
        </Typography>
      </Paper>
    </Container>
  );
};

export default HomePagept;