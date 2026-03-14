import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper,
    Divider
  } from '@mui/material';
  
  // Iconos de Material UI
  import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
  import DescriptionIcon from '@mui/icons-material/Description'; // FileText
  import CreditCardIcon from '@mui/icons-material/CreditCard';
  import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn'; // ClipboardCheck
  import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
  
  export default function NewPatients() {
    const faqs = [
      {
        question: '¿Qué debo traer a mi primera cita?',
        answer: 'Por favor trae tu identificación oficial, tu tarjeta de seguro dental (si aplica), y cualquier información médica relevante sobre medicamentos que tomes o condiciones de salud.',
      },
      {
        question: '¿Cuánto tiempo dura la primera consulta?',
        answer: 'La primera consulta generalmente dura entre 45 minutos y 1 hora. Esto incluye el examen dental completo, radiografías si son necesarias, y discusión del plan de tratamiento.',
      },
      {
        question: '¿Aceptan seguros dentales?',
        answer: 'Sí, trabajamos con la mayoría de los seguros dentales. Llámanos para verificar si aceptamos tu seguro específico. También ofrecemos planes de pago para quienes no tienen seguro.',
      },
      {
        question: '¿Ofrecen servicios de emergencia?',
        answer: 'Sí, ofrecemos atención de emergencia dental. Si tienes una emergencia, llámanos inmediatamente y haremos todo lo posible para atenderte el mismo día.',
      },
      {
        question: '¿Es doloroso el tratamiento dental?',
        answer: 'Utilizamos técnicas modernas y anestesia para minimizar cualquier molestia. La mayoría de nuestros pacientes reportan que los tratamientos son mucho más cómodos de lo que esperaban.',
      },
      {
        question: '¿Con qué frecuencia debo visitar al dentista?',
        answer: 'Recomendamos visitas de limpieza y revisión cada 6 meses para mantener una salud dental óptima y detectar cualquier problema tempranamente.',
      },
    ];
  
    const prices = [
      { service: 'Consulta Inicial', price: 'Gratis', description: 'Incluye examen completo y plan de tratamiento' },
      { service: 'Limpieza Dental', price: '$50 - $100', description: 'Limpieza profesional y pulido' },
      { service: 'Empaste (Resina)', price: '$80 - $150', description: 'Por diente, material de alta calidad' },
      { service: 'Blanqueamiento', price: '$200 - $400', description: 'Tratamiento completo con seguimiento' },
      { service: 'Corona Dental', price: '$500 - $800', description: 'Incluye preparación y colocación' },
      { service: 'Implante Dental', price: '$1,200 - $2,000', description: 'Implante completo con corona' },
    ];
  
    const steps = [
      {
        icon: <DescriptionIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: '1. Completa el Formulario',
        description: 'Llena el formulario de nuevo paciente en nuestra página de contacto o al llegar.',
      },
      {
        icon: <AssignmentTurnedInIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: '2. Examen Inicial',
        description: 'Realizaremos un examen completo y discutiremos tus necesidades dentales.',
      },
      {
        icon: <CreditCardIcon sx={{ fontSize: { xs: 40, sm: 44, md: 48 }, color: 'primary.main' }} />,
        title: '3. Plan de Tratamiento',
        description: 'Crearemos un plan personalizado con opciones de pago flexibles.',
      },
    ];
  
    return (
      <Box sx={{ bgcolor: 'grey.50' }}>
        {/* Header */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" align="center" gutterBottom fontWeight="500">
              Bienvenidos Nuevos Pacientes
            </Typography>
            <Typography variant="h6" align="center" sx={{ opacity: 0.9 }}>
              Estamos emocionados de ser parte de tu camino hacia una sonrisa saludable
            </Typography>
          </Container>
        </Box>
  
        {/* What to Expect */}
        <Box sx={{ py: 10, bgcolor: 'white' }}>
          <Container maxWidth="lg">
            <Typography variant="h4" align="center" gutterBottom mb={6} color="text.primary">
              Qué Esperar en Tu Primera Visita
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 3, sm: 2, md: 3 },
              justifyContent: 'center',
              alignItems: 'flex-start'
            }}>
              {steps.map((step, index) => (
                <Box 
                  key={index} 
                  sx={{ 
                    flex: { xs: '1 1 100%', sm: '1 1 33.333%' },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    minWidth: 0,
                    px: { xs: 0, sm: 1 }
                  }}
                >
                  <Box mb={2}>{step.icon}</Box>
                  <Typography variant="h6" gutterBottom fontWeight="600">
                    {step.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {step.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>
  
        {/* Pricing Section */}
        <Box sx={{ py: 10 }}>
          <Container maxWidth="lg">
            <Typography variant="h4" align="center" gutterBottom color="text.primary">
              Precios Estimados
            </Typography>
            <Typography align="center" color="text.secondary" sx={{ mb: 6, maxWidth: 700, mx: 'auto' }}>
              Los precios son aproximados y pueden variar según las necesidades específicas de cada paciente.
              Ofrecemos financiamiento y planes de pago.
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              flexWrap: 'wrap',
              gap: 3,
              justifyContent: 'center'
            }}>
              {prices.map((item, index) => (
                <Box 
                  key={index}
                  sx={{ 
                    flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(50% - 12px)' },
                    maxWidth: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(50% - 12px)' },
                    minWidth: { sm: 'calc(50% - 12px)', md: 'calc(50% - 12px)' }
                  }}
                >
                  <Paper elevation={2} sx={{ p: 4, height: '100%', borderRadius: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      {item.service}
                    </Typography>
                    <Typography variant="h5" color="primary.main" fontWeight="700" mb={2}>
                      {item.price}
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </Paper>
                </Box>
              ))}
            </Box>
            <Typography variant="caption" display="block" align="center" sx={{ mt: 4, color: 'text.secondary' }}>
              * Los precios son orientativos. Consulta inicial gratuita para presupuesto personalizado.
            </Typography>
          </Container>
        </Box>
  
        {/* FAQ Section */}
        <Box sx={{ py: 10, bgcolor: 'white' }}>
          <Container maxWidth="md">
            <Typography variant="h4" align="center" gutterBottom mb={6}>
              Preguntas Frecuentes
            </Typography>
            <Box>
              {faqs.map((faq, index) => (
                <Accordion key={index} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', mb: 1, '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />}>
                    <Typography fontWeight="500">{faq.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Container>
        </Box>
  
        {/* Info Boxes */}
        <Box sx={{ py: 10 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4} justifyContent="center">
              {[
                { title: 'Opciones de Pago', items: ['Aceptamos efectivo, tarjetas de crédito y débito', 'Planes de pago mensuales sin intereses', 'Trabajamos con la mayoría de seguros dentales', 'Financiamiento disponible para tratamientos mayores', 'Descuentos especiales para familias'] },
                { title: 'Documentos Necesarios', items: ['Identificación oficial vigente', 'Tarjeta de seguro dental (si aplica)', 'Historial médico y dental previo', 'Lista de medicamentos actuales', 'Radiografías dentales recientes (si las tienes)'] }
              ].map((section, idx) => (
                <Grid item xs={12} md={6} key={idx}>
                  <Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
                    <CardContent sx={{ p: 4 }}>
                      <Typography variant="h5" gutterBottom fontWeight="600">
                        {section.title}
                      </Typography>
                      <List>
                        {section.items.map((text) => (
                          <ListItem key={text} disableGutters>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleOutlineIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={text} primaryTypographyProps={{ color: 'text.secondary' }} />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      </Box>
    );
  }