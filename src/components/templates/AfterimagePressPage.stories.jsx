import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import { afterimageTheme } from '../../styles/themes';
import AfterimagePressPage from './AfterimagePressPage';

export default {
  title: 'Page/AfterimagePress',
  component: AfterimagePressPage,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Docs = {
  render: () => (
    <ThemeProvider theme={afterimageTheme}>
      <CssBaseline />
      <AfterimagePressPage />
    </ThemeProvider>
  ),
};

