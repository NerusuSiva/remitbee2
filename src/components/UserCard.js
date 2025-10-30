import React from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const UserCard = ({ user }) => {
  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          background: 'rgba(32, 32, 32, 0.8)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          border: '1px solid rgba(64, 64, 64, 0.5)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            background: 'rgba(40, 40, 40, 0.9)',
            borderColor: 'rgba(128, 128, 128, 0.7)'
          }
        }}
      >
        <CardContent>
          <Typography 
            variant="h5" 
            component="div" 
            gutterBottom
            sx={{ 
              color: '#E0E0E0',
              fontWeight: 'bold',
              borderBottom: '2px solid rgba(128,128,128,0.3)',
              pb: 1,
              textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
            }}
          >
            {user.name}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            @{user.username}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            📧 {user.email}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            📱 {user.phone}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            🌐 {user.website}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mt: 2, mb: 1 }}>
            🏢 {user.company.name}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            📍 {user.address.street}, {user.address.suite}, {user.address.city}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default UserCard;