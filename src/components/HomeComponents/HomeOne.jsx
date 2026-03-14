import React from 'react';
import { Link } from 'react-router';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Stack,
  Paper,
  Card,
} from '@mui/material';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import GroupsIcon from '@mui/icons-material/Groups';
import StarIcon from '@mui/icons-material/Star';

export default function Home() {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      text: 'Excelente atención y profesionalismo. El equipo es muy amable.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      text:
        'Finalmente encontré DentalCare. Muy recomendado. El trato es excepcional.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Ana Martínez',
      text: 'El ambiente es muy acogedor.',
      rating: 5,
    },
  ];

  const features = [
    {
      icon: <WorkspacePremiumIcon sx={{ fontSize: 48 }} color="primary" />,
      title: 'Profesionales Certificados',
      description:
        'Equipo de dentistas con más de 15 años de experiencia comprobada.',
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 48 }} color="primary" />,
      title: 'Atención Personalizada',
      description: 'Tratamientos adaptados a cada paciente.',
    },
    {
      icon: <CalendarMonthIcon sx={{ fontSize: 48 }} color="primary" />,
      title: 'Horarios Flexibles',
      description: 'Citas disponibles de lunes a sábado.',
    },
  ];

  return (
    <Box>
      {/* HERO */}
      <Box
        component="section"
        sx={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1758205307854-5f0b57c27f17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjB0ZWFtfGVufDF8fHx8MTc2NzA5OTUzMHww&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          color: 'white',
          py: 15,
          textAlign: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(37, 99, 235, 0.4)',
            zIndex: 0,
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Tu Sonrisa, Nuestra Pasión
          </Typography>
          <Typography variant="h5" sx={{ mb: 6, opacity: 0.9 }}>
            Clínica dental moderna con tecnología de vanguardia.
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              component={Link}
              to="/book-appointment"
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'white',
                color: '#2563eb',
                fontWeight: 'bold',
                '&:hover': { bgcolor: '#f1f5f9' },
              }}
            >
              Agendar Cita
            </Button>

            <Button
              component={Link}
              to="/services"
              variant="outlined"
              size="large"
              sx={{ color: 'white', borderColor: 'white' }}
            >
              Ver Servicios
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* FEATURES */}
      <Box component="section" sx={{ py: 10, bgcolor: '#f9fafb' }}>
        <Container maxWidth="xl">
          <Typography
            variant="h4"
            align="center"
            sx={{ mb: 8, fontWeight: 'bold' }}
          >
            ¿Por Qué Elegirnos?
          </Typography>

          <Grid container spacing={4} alignItems="stretch">
            {features.map((feature, index) => (
              <Grid
                item
                key={index}
                xs={12}
                sm={6}
                md={3}
                sx={{ display: 'flex' }}
              >
                <Paper
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', mb: 2 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* TESTIMONIALS */}
      <Box component="section" sx={{ py: 10 }}>
        <Container maxWidth="xl">
          <Typography
            variant="h4"
            align="center"
            sx={{ mb: 8, fontWeight: 'bold' }}
          >
            Lo Que Dicen Nuestros Pacientes
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: { xs: 2, sm: 2, md: 3 },
            }}
          >
            {testimonials.map((testimonial) => (
              <Box
                key={testimonial.id}
                sx={{
                  display: 'flex',
                }}
              >
                <Card
                  sx={{
                    p: 3,
                    bgcolor: '#f9fafb',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    width: '100%',
                    borderRadius: 2,
                  }}
                >
                  <Stack direction="row" spacing={0} sx={{ mb: 2 }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} sx={{ color: '#facc15' }} />
                    ))}
                  </Stack>

                  <Box sx={{ flexGrow: 1, mb: 2 }}>
                    <Typography sx={{ fontStyle: 'italic' }}>
                      "{testimonial.text}"
                    </Typography>
                  </Box>

                  <Typography sx={{ fontWeight: 'bold', mt: 'auto' }}>
                    — {testimonial.name}
                  </Typography>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA */}
      <Box
        component="section"
        sx={{
          py: 10,
          bgcolor: '#2563eb',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
            ¿Listo Para Tu Mejor Sonrisa?
          </Typography>
          <Button
            component={Link}
            to="/book-appointment"
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: '#2563eb',
              fontWeight: 'bold',
              px: 6,
            }}
          >
            Contactar Ahora
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
