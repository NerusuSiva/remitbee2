import React from 'react';
import { TextField, Box } from '@mui/material';

const SearchBar = ({ onSearch }) => {
  const handleChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <Box mb={3}>
      <TextField
        fullWidth
        placeholder="Search contacts..."
        onChange={handleChange}
        variant="outlined"
        sx={{
          backgroundColor: '#1e293b',
          borderRadius: '50px',
          input: { color: '#fff' },
          '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
          '& input::placeholder': { color: '#94a3b8' },
        }}
      />
    </Box>
  );
};

export default SearchBar;
