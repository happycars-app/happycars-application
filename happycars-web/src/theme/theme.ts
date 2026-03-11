'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#452DFF',
      light: '#6B5CFF',
      dark: '#3421CC',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF7D4A',
      light: '#FF9B73',
      dark: '#CC6438',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#DD2230',
    },
    success: {
      main: '#0E9845',
      light: '#EAF9E9',
    },
    warning: {
      main: '#FFC433',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#494949',
      disabled: '#9C9C9C',
    },
    grey: {
      50: '#FBFBFB',
      100: '#F8F8F8',
      200: '#F5F5F7',
      300: '#EFEFEF',
      400: '#BABABA',
      500: '#9B9B9B',
      600: '#747474',
      700: '#555555',
      800: '#242424',
      900: '#1F1F1F',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.22,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.22,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.786,
    },
    h4: {
      fontSize: '1.375rem',
      fontWeight: 600,
      lineHeight: 1.22,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.7,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.333,
    },
    body1: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.889,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.571,
    },
    button: {
      fontFamily: 'Inter, sans-serif',
      fontWeight: 600,
      textTransform: 'none' as const,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'none' as const,
          fontWeight: 600,
          fontSize: '1rem',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        containedPrimary: {
          backgroundColor: '#452DFF',
          '&:hover': { backgroundColor: '#3421CC' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 10px 27px rgba(117,117,117,0.1)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          fontSize: '0.75rem',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
  },
});

export default theme;
