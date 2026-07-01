import { createTheme } from '@mui/material/styles';

const paper = '#F4F1EA';
const paperAged = '#E7E0D3';
const ink = '#0B0A08';
const ash = '#5F5B53';
const dust = '#8A8479';
const rule = '#C9C0B1';

const afterimageTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: ink,
      contrastText: paper,
    },
    secondary: {
      main: ash,
      contrastText: paper,
    },
    background: {
      default: paper,
      paper,
    },
    text: {
      primary: ink,
      secondary: ash,
      disabled: dust,
    },
    divider: rule,
    grey: {
      50: '#FAF8F2',
      100: paper,
      200: paperAged,
      300: rule,
      500: dust,
      700: ash,
      900: ink,
    },
    action: {
      hover: 'rgba(11, 10, 8, 0.05)',
      focus: 'rgba(11, 10, 8, 0.14)',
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
          '--font-mono': '"IBM Plex Mono", "SFMono-Regular", monospace',
          '--font-stamp': '"Special Elite", "Courier New", monospace',
          '--aip-paper': paper,
          '--aip-paper-aged': paperAged,
          '--aip-ink': ink,
          '--aip-ash': ash,
          '--aip-dust': dust,
          '--aip-rule': rule,
          '--aip-rule-faint': 'rgba(95, 91, 83, 0.24)',
          '--layout-max': '1660px',
          '--page-x': 'clamp(32px, 5.5vw, 104px)',
          '--page-x-mobile': '18px',
          '--type-micro': '0.68rem',
          '--type-body-lg': 'clamp(1.02rem, 1.45vw, 1.34rem)',
          '--type-h1': 'clamp(4.6rem, 12vw, 13.5rem)',
          '--type-h2': 'clamp(3.2rem, 8vw, 9rem)',
        },
        body: {
          backgroundColor: paper,
          color: ink,
        },
        '::selection': {
          backgroundColor: ink,
          color: paper,
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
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
