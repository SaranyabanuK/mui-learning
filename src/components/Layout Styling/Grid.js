import React from 'react';
import { Grid, Paper } from '@mui/material';

export default function GridE() {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={4}>
        <Paper sx={{ padding: 2, textAlign: 'center' }}>Item 1</Paper>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <Paper sx={{ padding: 2, textAlign: 'center' }}>Item 2</Paper>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <Paper sx={{ padding: 2, textAlign: 'center' }}>Item 3</Paper>
      </Grid>
    </Grid>
  );
}
