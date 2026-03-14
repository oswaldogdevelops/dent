import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar
} from '@mui/material';

// Iconos de Material UI
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';

export default function DentNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/services', label: 'Servicios' },
    { path: '/about', label: 'Nosotros' },
    { path: '/new-patients', label: 'Nuevos Pacientes' },
    { path: '/book-appointment', label: 'Agendar Cita' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 80, justifyContent: 'space-between' }}>
          
          {/* Logo Section */}
          <Box 
            component={RouterLink} 
            to="/" 
            sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', gap: 1.5 }}
          >
            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
              <span style={{ fontSize: '1.2rem' }}>🦷</span>
            </Avatar>
            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 700,
                color: 'primary.main',
                fontSize: '1.5rem',
              }}
            >
              DentalCare
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
            {navLinks.map((link) => (
              <Button
                key={link.path}
                component={RouterLink}
                to={link.path}
                sx={{
                  textTransform: 'none',
                  fontWeight: 500,
                  color: isActive(link.path) ? 'primary.main' : 'text.secondary',
                  '&:hover': { color: 'primary.main' }
                }}
              >
                {link.label}
              </Button>
            ))}
            
            <Button
              variant="contained"
              startIcon={<PhoneIcon />}
              href="tel:+1234567890"
              sx={{ 
                borderRadius: 2, 
                textTransform: 'none',
                px: 3 
              }}
            >
              (58) 456-7890
            </Button>
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' }, color: 'text.secondary' }}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer (Navigation) */}
      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: { mt: '80px', boxShadow: 3 }
        }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        <Box sx={{ width: 'auto', pb: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={link.path}
                  onClick={handleDrawerToggle}
                  selected={isActive(link.path)}
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'blue.50',
                      color: 'primary.main',
                      '& .MuiTypography-root': { fontWeight: 'bold' }
                    }
                  }}
                >
                  <ListItemText primary={link.label} sx={{ px: 2 }} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton 
                component="a" 
                href="tel:+1234567890"
                sx={{ color: 'primary.main' }}
              >
                <PhoneIcon sx={{ mr: 2, ml: 2 }} />
                <ListItemText primary="(123) 456-7890" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}