import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  Avatar, 
  Stack 
} from '@mui/material';
import { 
  Favorite as HeartIcon, 
  TrackChanges as TargetIcon, 
  People as UsersIcon, 
  EmojiEvents as AwardIcon 
} from '@mui/icons-material';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function About() {
  const values = [
    {
      icon: <HeartIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Compromiso',
      description: 'Dedicados a brindar la mejor atención dental a cada uno de nuestros pacientes.',
    },
    {
      icon: <TargetIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Excelencia',
      description: 'Nos esforzamos por ofrecer servicios de la más alta calidad en cada tratamiento.',
    },
    {
      icon: <UsersIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Empatía',
      description: 'Entendemos las necesidades de nuestros pacientes y creamos un ambiente acogedor.',
    },
    {
      icon: <AwardIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Innovación',
      description: 'Utilizamos tecnología de vanguardia para ofrecer los mejores resultados.',
    },
  ];

  const team = [
    {
      name: 'Dr. Juan Pérez',
      role: 'Director General',
      specialty: 'Especialista en Implantología',
    },
    {
      name: 'Dra. Laura Sánchez',
      role: 'Ortodoncista',
      specialty: 'Máster en Ortodoncia',
    },
    {
      name: 'Dr. Miguel Torres',
      role: 'Endodoncista',
      specialty: 'Especialista en Endodoncia',
    },
  ];

  const stats = [
    { label: 'Años de Experiencia', value: '15+' },
    { label: 'Pacientes Satisfechos', value: '10,000+' },
    { label: 'Tasa de Satisfacción', value: '98%' },
    { label: 'Premios y Reconocimientos', value: '50+' },
  ];

  return (
    <Box sx={{ bgcolor: '#f9fafb' }}>
      {/* Header */}
      <Box component="section" sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'medium' }}>
            Sobre Nosotros
          </Typography>
          <Typography variant="h6" sx={{ color: 'primary.light', fontWeight: 'regular' }}>
            Conoce al equipo detrás de tu mejor sonrisa
          </Typography>
        </Container>
      </Box>

      {/* Our Story */}
      <Box component="section" sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="xl">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} lg={4}>
              <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'text.primary', mb: 3 }}>
                Nuestra Historia
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                DentalCare nació en 2008 con la visión de crear una clínica dental donde los pacientes
                se sintieran cómodos y recibieran atención de primera calidad. Desde entonces, hemos
                ayudado a más de 10,000 pacientes a lograr la sonrisa que siempre soñaron.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                Nuestro equipo está formado por profesionales altamente capacitados que se mantienen
                actualizados con las últimas técnicas y tecnologías en odontología. Creemos que cada
                paciente merece un tratamiento personalizado y una experiencia excepcional.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                En DentalCare, no solo tratamos dientes, cuidamos sonrisas y transformamos vidas.
              </Typography>
            </Grid>
           
              <Box
                component={ImageWithFallback}
                src="https://images.unsplash.com/photo-1758205307854-5f0b57c27f17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjB0ZWFtfGVufDF8fHx8MTc2NzA5OTUzMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo dental"
                sx={{
                  borderRadius: 2,
                  boxShadow: 3,
                  width: '100%',
                  height: 600,
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
           
          </Grid>
        </Container>
      </Box>

      {/* Our Values */}
      <Box component="section" sx={{ py: 10 }}>
        <Container maxWidth="xl">
          <Typography variant="h4" align="center" sx={{ mb: 8, color: 'text.primary' }}>
            Nuestros Valores
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card sx={{ p: 4, height: '100%', textAlign: 'center', boxShadow: 1, borderRadius: 2, maxWidth: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                    {value.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom sx={{ color: 'text.primary' }}>
                    {value.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {value.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Team */}
      <Box component="section" sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" sx={{ mb: 8, color: 'text.primary' }}>
            Nuestro Equipo
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {team.map((member, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ p: 4, textAlign: 'center', bgcolor: '#f9fafb', boxShadow: 1, borderRadius: 2 }}>
                  <Avatar
                    sx={{
                      width: 96,
                      height: 96,
                      bgcolor: 'primary.main',
                      mx: 'auto',
                      mb: 2,
                      fontSize: '2rem'
                    }}
                  >
                    {member.name.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" gutterBottom sx={{ color: 'text.primary' }}>
                    {member.name}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: 'primary.main', fontWeight: 'bold', mb: 1 }}>
                    {member.role}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {member.specialty}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Stats */}
      <Box component="section" sx={{ py: 8, bgcolor: 'primary.main', color: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center" justifyContent="center">
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body1" sx={{ color: 'primary.light' }}>
                  {stat.label}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}