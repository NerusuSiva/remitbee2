import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import UserGrid from './components/UserGrid';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setFilteredUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box textAlign="center" mb={4}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#22c55e',
            borderRadius: '20px',
            p: 2,
            mb: 2,
            boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
            width="40"
            height="40"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.797.607 6.879 1.682M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </Box>
        <Typography variant="h3" sx={{ color: '#fff', fontWeight: 'bold' }}>
          Contact Directory
        </Typography>
        <Typography variant="subtitle1" sx={{ color: '#94a3b8', mb: 2 }}>
          Discover and connect with your team members seamlessly
        </Typography>
        <Box
          sx={{
            backgroundColor: '#1e293b',
            display: 'inline-block',
            px: 3,
            py: 1,
            borderRadius: '30px',
            boxShadow: 'inset 0 0 5px rgba(255,255,255,0.1)',
          }}
        >
          <Typography sx={{ color: '#22c55e', fontWeight: '600' }}>
            {filteredUsers.length} Contacts Available
          </Typography>
        </Box>
      </Box>

      <SearchBar onSearch={handleSearch} />
      <UserGrid users={filteredUsers} />
    </Container>
  );
}

export default App;
