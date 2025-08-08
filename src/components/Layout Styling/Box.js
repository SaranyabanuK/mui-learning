import React from 'react';
import { Box } from '@mui/material';

export default function BoxE() {
  return (
    <Box
      sx={{
        backgroundColor: 'lightblue',
        padding: 3,
        borderRadius: 2,
        textAlign: 'center'
      }}
    >
       This is a Box  {/*— like a div, but cooler  */}
    </Box>
  );
}
