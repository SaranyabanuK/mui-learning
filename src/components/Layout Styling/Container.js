import React from 'react';
import { Container, Typography } from '@mui/material';

export default function ContainerE() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Centered Content
      </Typography>
      <Typography>
        This is inside a Container  {/* — great for main page sections. */}
      </Typography>
    </Container>
  );
}
