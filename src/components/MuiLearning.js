
import React from 'react';
import { Button, Typography, Stack } from '@mui/material';

export default function Mui() {
  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h3" gutterBottom>
        Hello Material UI
      </Typography>

      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="primary">
          Primary
        </Button>
        <Button variant="outlined" color="secondary">
          Outlined
        </Button>
        <Button variant="text" color="error">
          Text Button
        </Button>
      </Stack>
    </div>
  );
}
