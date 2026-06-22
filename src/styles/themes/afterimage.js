import { createTheme } from '@mui/material/styles';

const afterimageTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0A0A0A',
      contrastText: '#F4F4F1',
    },
    secondary: {
      main: '#1A1A1A',
      contrastText: '#F4F4F1',
    },
    background: {
      default: '#F4F4F1',
      paper: '#F4F4F1',
    },
    text: {
      primary: '#0A0A0A',
      secondary: '#6B6B6B',
      disabled: '#8C8C8C',
    },
    divider: '#D9D9D9',
    grey: {
      50: '#F8F8F5',
      100: '#F4F4F1',
      200: '#D9D9D9',
      300: '#B6B2AA',
      500: '#6B6B6B',
      800: '#1A1A1A',
      900: '#0A0A0A',
    },
    action: {
      hover: 'rgba(10, 10, 10, 0.05)',
      focus: 'rgba(10, 10, 10, 0.12)',
    },
  },
  typography: {
    fontFamily: '"IBM Plex Sans", "Helvetica Neue", sans-serif',
    fontSize: 14,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: { fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 400 },
    h2: { fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 400 },
    h3: { fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 400 },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.65 },
    button: { textTransform: 'none', letterSpacing: '0.04em' },
  },
  shape: {
    borderRadius: 0,
  },
  transitions: {
    duration: {
      shortest: 180,
      shorter: 240,
      short: 300,
      standard: 450,
      complex: 700,
      enteringScreen: 650,
      leavingScreen: 400,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--font-display': '"Cormorant Garamond", Georgia, serif',
          '--font-body': '"IBM Plex Sans", "Helvetica Neue", sans-serif',
        },
        body: {
          backgroundColor: '#F4F4F1',
          color: '#0A0A0A',
        },
        '::selection': {
          backgroundColor: '#0A0A0A',
          color: '#F4F4F1',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textUnderlineOffset: '0.2em',
          '&:focus-visible': {
            outline: '1px solid currentColor',
            outlineOffset: '5px',
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },
  },
});

export default afterimageTheme;

