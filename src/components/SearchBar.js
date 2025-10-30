import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ onSearch }) => {
  const handleChange = (event) => {
    onSearch(event.target.value);
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search users by name..."
      onChange={handleChange}
      sx={{ 
        mb: 4,
        '& .MuiOutlinedInput-root': {
          backgroundColor: 'rgba(32, 32, 32, 0.8)',
          backdropFilter: 'blur(10px)',
          borderRadius: '50px',
          '& fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.2)'
          },
          '&:hover fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.4)'
          },
          '&.Mui-focused fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.6)'
          }
        },
        '& .MuiInputBase-input': {
          color: 'white',
          '&::placeholder': {
            color: 'rgba(255, 255, 255, 0.7)',
            opacity: 1
          }
        }
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />
          </InputAdornment>
        )
      }}
    />
  );
};

export default SearchBar;