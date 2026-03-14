import React from 'react';
import { Link as RouterLink } from 'react-router';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  Avatar
} from '@mui/material';
import {
  LocationOn as MapPin,
  Phone,
  Email as Mail,
  AccessTime as Clock
} from '@mui/icons-material';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#111827', // Gray 900
        color: 'white',
        py: 8,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  width: 40,
                  height: 40,
                  fontSize: '1.25rem'
                }}
              >
                🦷
              </Avatar>
              <Typography variant="h5" component="span" sx={{ fontWeight: 'bold' }}>
                DentalCare
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'grey.400', lineHeight: 1.8 }}>
              Tu sonrisa es nuestra prioridad. Brindamos atención dental de calidad con tecnología moderna.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" sx={{ mb: 3, fontSize: '1.1rem' }}>
              Enlaces Rápidos
            </Typography>
            <Stack component="ul" spacing={1.5} sx={{ p: 0, m: 0, listStyle: 'none' }}>
              {[
                { name: 'Inicio', path: '/' },
                { name: 'Servicios', path: '/services' },
                { name: 'Nosotros', path: '/about' },
                { name: 'Nuevos Pacientes', path: '/new-patients' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    component={RouterLink}
                    to={link.path}
                    underline="none"
                    sx={{
                      color: 'grey.400',
                      transition: '0.3s',
                      '&:hover': { color: 'white' }
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 3, fontSize: '1.1rem' }}>
              Contacto
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <MapPin sx={{ color: 'primary.main', fontSize: 20, mt: 0.5 }} />
                <Typography variant="body2" sx={{ color: 'grey.400' }}>
                Esquina Reducto a Municipal<br />
                      Av. Baralt, Caracas 1010<br />
                      Distrito Capital
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Phone sx={{ color: 'primary.main', fontSize: 20 }} />
                <Link
                  href="tel:+1234567890"
                  underline="none"
                  sx={{
                    color: 'grey.400',
                    transition: '0.3s',
                    '&:hover': { color: 'white' }
                  }}
                >
                  (58) 456-7890
                </Link>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Mail sx={{ color: 'primary.main', fontSize: 20 }} />
                <Link
                  href="mailto:info@dentalcare.com"
                  underline="none"
                  sx={{
                    color: 'grey.400',
                    transition: '0.3s',
                    '&:hover': { color: 'white' }
                  }}
                >
                  info@dentalcareblt.com
                </Link>
              </Box>
            </Stack>
          </Grid>

          {/* Hours */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ mb: 3, fontSize: '1.1rem' }}>
              Horario
            </Typography>
            <Stack spacing={1.5}>
              {[
                { day: 'Lun - Vie', hours: '9:00 - 18:00' },
                { day: 'Sábado', hours: '9:00 - 14:00' },
                { day: 'Domingo', hours: 'Cerrado' },
              ].map((item, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Clock sx={{ color: 'primary.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.day}: {item.hours}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: 'grey.800',
            mt: 8,
            pt: 4,
            textAlign: 'center'
          }}
        >
          <Typography variant="body2" sx={{ color: 'grey.500' }}>
            &copy; {currentYear} DentalCare. Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}