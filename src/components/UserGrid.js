import React from 'react';
import { Grid } from '@mui/material';
import UserCard from './UserCard';

const UserGrid = ({ users }) => {
  return (
    <Grid container spacing={3}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </Grid>
  );
};

export default UserGrid;