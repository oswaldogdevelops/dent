import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Paper,
  Stack,
  Link,
  Card,
  CardContent
} from '@mui/material';

// Iconos de Material UI
import LocationOnIcon from '@mui/icons-material/LocationOn'; // MapPin
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email'; // Mail
import AccessTimeIcon from '@mui/icons-material/AccessTime'; // Clock
import EventIcon from '@mui/icons-material/Event'; // Calendar

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias por tu solicitud! Te contactaremos pronto para confirmar tu cita.');
    setFormData({
      name: '', email: '', phone: '', date: '', time: '', service: '', message: '',
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Box sx={{ bgcolor: 'grey.50', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom fontWeight="500">
            Agenda Tu Cita
          </Typography>
          <Typography variant="h6" align="center" sx={{ opacity: 0.9 }}>
            Estamos aquí para ayudarte. Reserva tu cita hoy mismo
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 10 }}>
        {/* Contact Form */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 5 }, borderRadius: 2, mb: 6, mx: 2 }}>
          <Typography variant="h5" gutterBottom mb={4} fontWeight="600">
            Solicitar Cita
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Nombre Completo"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    variant="outlined"
                  />
                  <TextField
                    fullWidth
                    label="Correo Electrónico"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Teléfono"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Fecha Preferida"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    fullWidth
                    label="Hora Preferida"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    fullWidth
                    select
                    label="Servicio"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <MenuItem value=""><em>Selecciona un servicio</em></MenuItem>
                    <MenuItem value="limpieza">Limpieza Dental</MenuItem>
                    <MenuItem value="blanqueamiento">Blanqueamiento</MenuItem>
                    <MenuItem value="ortodoncia">Ortodoncia</MenuItem>
                    <MenuItem value="implantes">Implantes Dentales</MenuItem>
                    <MenuItem value="endodoncia">Endodoncia</MenuItem>
                    <MenuItem value="cirugia">Cirugía Oral</MenuItem>
                    <MenuItem value="otro">Otro</MenuItem>
                  </TextField>
                  <TextField
                    fullWidth
                    label="Mensaje (Opcional)"
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                  />
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{ py: 1.5, fontSize: '1.1rem', textTransform: 'none' }}
                  >
                    Enviar Solicitud
                  </Button>
                </Stack>
              </Box>
            </Paper>

        {/* Contact Information */}
        <Stack spacing={4} sx={{ mt: 6, mx: 2 }}>
              <Paper sx={{ p: 4, borderRadius: 2 }}>
                <Typography variant="h5" gutterBottom mb={4} fontWeight="600">
                  Información de Contacto
                </Typography>
                
                <Stack spacing={3}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <LocationOnIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1" fontWeight="600">Dirección</Typography>
                      <Typography variant="body2" color="text.secondary">
                      Esquina Reducto a Municipal<br />
                      Av. Baralt, Caracas 1010<br />
                      Distrito Capital
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <PhoneIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1" fontWeight="600">Teléfono</Typography>
                      <Link href="tel:+1234567890" underline="hover" color="text.secondary">
                        (58) 456-7890
                      </Link>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <EmailIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1" fontWeight="600">Email</Typography>
                      <Link href="mailto:info@dentalcare.com" underline="hover" color="text.secondary">
                        info@dentalcarebrlt.com
                      </Link>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <AccessTimeIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1" fontWeight="600">Horario de Atención</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Lunes - Viernes: 9:00 AM - 6:00 PM<br />
                        Sábado: 9:00 AM - 2:00 PM<br />
                        Domingo: Cerrado
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Paper>

              <Card sx={{ bgcolor: 'blue.50', border: '1px solid', borderColor: 'blue.200' }} elevation={0}>
                <CardContent sx={{ display: 'flex', gap: 2, p: 3 }}>
                  <EventIcon color="primary" sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="h6" gutterBottom fontWeight="600">
                      ¿Necesitas una cita urgente?
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Para emergencias dentales, llámanos directamente y haremos nuestro mejor esfuerzo para atenderte el mismo día.
                    </Typography>
                    <Button variant="contained" href="tel:+1234567890">
                      Llamar Ahora
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Stack>

        {/* Map Placeholder */}
        <Paper sx={{ mt: 8, p: 4, borderRadius: 2, mx: 2 }}>
          <Typography variant="h5" gutterBottom mb={3} fontWeight="600">
            Nuestra Ubicación
          </Typography>
          <Box 
            sx={{ 
              bgcolor: 'grey.200', 
              height: 400, 
              borderRadius: 2, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}
          >
            <Typography color="text.disabled">Mapa de ubicación</Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}