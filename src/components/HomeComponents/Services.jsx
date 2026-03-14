import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
  } from '@mui/material';
  
  // Iconos de Material UI
  import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'; // Sparkles
  import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'; // Shield
  import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt'; // Smile
  import MedicalServicesIcon from '@mui/icons-material/MedicalServices'; // Stethoscope
  import VaccinesIcon from '@mui/icons-material/Vaccines'; // Syringe
  import BuildIcon from '@mui/icons-material/Build'; // Wrench
  import CheckCircleIcon from '@mui/icons-material/CheckCircle';
  
  export default function Services() {
    const services = [
      {
        icon: <AutoAwesomeIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Limpieza Dental',
        description: 'Limpieza profesional para mantener tus dientes sanos y prevenir enfermedades.',
        price: 'Desde $50',
      },
      {
        icon: <VerifiedUserIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Blanqueamiento',
        description: 'Tratamientos de blanqueamiento dental para una sonrisa más brillante.',
        price: 'Desde $200',
      },
      {
        icon: <SentimentSatisfiedAltIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Ortodoncia',
        description: 'Brackets y alineadores invisibles para corregir la posición de tus dientes.',
        price: 'Desde $1,500',
      },
      {
        icon: <BuildIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Implantes Dentales',
        description: 'Reemplazo permanente de dientes perdidos con la mejor tecnología.',
        price: 'Desde $1,200',
      },
      {
        icon: <MedicalServicesIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Endodoncia',
        description: 'Tratamientos de conducto para salvar dientes dañados.',
        price: 'Desde $400',
      },
      {
        icon: <VaccinesIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: 'Cirugía Oral',
        description: 'Extracciones y procedimientos quirúrgicos dentales.',
        price: 'Desde $150',
      },
    ];
  
    const benefits1 = [
      'Radiografía digital de baja radiación',
      'Escáner 3D para diagnósticos precisos',
      'Láser dental para tratamientos menos invasivos',
      'Anestesia computarizada para mayor comodidad',
    ];
  
    const benefits2 = [
      'Consulta inicial gratuita',
      'Planes de pago flexibles',
      'Aceptamos seguros dentales',
      'Financiamiento sin intereses disponible',
    ];
  
    return (
      <Box sx={{ bgcolor: 'grey.50' }}>
        {/* Header */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', py: { xs: 4, sm: 6, md: 8 } }}>
          <Container maxWidth="lg">
            <Typography 
              variant="h3" 
              align="center" 
              gutterBottom 
              sx={{ 
                fontWeight: 500,
                fontSize: { xs: '1.75rem', sm: '2.125rem', md: '3rem' }
              }}
            >
              Nuestros Servicios
            </Typography>
            <Typography 
              variant="h6" 
              align="center" 
              sx={{ 
                color: 'blue.100', 
                opacity: 0.9,
                fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem' },
                px: { xs: 2, sm: 0 }
              }}
            >
              Ofrecemos una amplia gama de servicios dentales para toda la familia
            </Typography>
          </Container>
        </Box>
  
        {/* Services Grid */}
        <Container maxWidth="xl" sx={{ py: { xs: 4, sm: 6, md: 10 }, px: { xs: 2, sm: 3, md: 4 } }}>
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} justifyContent="center">
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    textAlign: 'center', 
                    p: { xs: 2, sm: 2.5, md: 3 },
                    transition: '0.3s',
                    '&:hover': { boxShadow: 6 }
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 1.5, md: 2 } }}>
                      {service.icon}
                    </Box>
                    <Typography 
                      variant="h5" 
                      component="h3" 
                      gutterBottom 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: { xs: '1.25rem', sm: '1.35rem', md: '1.5rem' }
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      sx={{ 
                        mb: { xs: 1.5, md: 2 }, 
                        minHeight: { xs: 50, md: 60 },
                        fontSize: { xs: '0.8125rem', md: '0.875rem' }
                      }}
                    >
                      {service.description}
                    </Typography>
                    <Typography 
                      variant="subtitle1" 
                      color="primary.main" 
                      sx={{ 
                        fontWeight: 700,
                        fontSize: { xs: '0.875rem', md: '1rem' }
                      }}
                    >
                      {service.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
  
        {/* Additional Info */}
        <Box sx={{ bgcolor: 'white', py: { xs: 4, sm: 6, md: 10 } }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' }, 
              gap: { xs: 3, sm: 3.5, md: 4 },
              alignItems: 'flex-start'
            }}>
              <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 50%' }, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
                <Typography 
                  variant="h4" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.125rem' }
                  }}
                >
                  Tecnología de Vanguardia
                </Typography>
                <Typography 
                  color="text.secondary" 
                  paragraph
                  sx={{
                    fontSize: { xs: '0.875rem', md: '1rem' }
                  }}
                >
                  En DentalCare utilizamos la última tecnología en equipamiento dental para garantizar
                  tratamientos precisos, cómodos y efectivos.
                </Typography>
                <List>
                  {benefits1.map((text) => (
                    <ListItem key={text} disableGutters>
                      <ListItemIcon sx={{ minWidth: { xs: 32, md: 36 } }}>
                        <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 20, md: 24 } }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={text}
                        primaryTypographyProps={{
                          sx: { fontSize: { xs: '0.8125rem', md: '0.875rem' } }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>

              <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 50%' }, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
                <Typography 
                  variant="h4" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.125rem' }
                  }}
                >
                  Planes de Tratamiento
                </Typography>
                <Typography 
                  color="text.secondary" 
                  paragraph
                  sx={{
                    fontSize: { xs: '0.875rem', md: '1rem' }
                  }}
                >
                  Entendemos que cada paciente es único. Por eso creamos planes de tratamiento
                  personalizados que se ajustan a tus necesidades y presupuesto.
                </Typography>
                <List>
                  {benefits2.map((text) => (
                    <ListItem key={text} disableGutters>
                      <ListItemIcon sx={{ minWidth: { xs: 32, md: 36 } }}>
                        <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 20, md: 24 } }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={text}
                        primaryTypographyProps={{
                          sx: { fontSize: { xs: '0.8125rem', md: '0.875rem' } }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>
    );
  }