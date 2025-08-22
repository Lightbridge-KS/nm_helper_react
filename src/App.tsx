import { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  BottomNavigation, 
  BottomNavigationAction,
  Box,
  Container
} from '@mui/material';
import { 
  Height as HeightIcon, 
  Percent as PercentIcon,
  LightMode,
  DarkMode,
  SettingsBrightness
} from '@mui/icons-material';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import SpineHeightCalculator from './components/SpineHeightCalculator';
import ChangeCalculator from './components/ChangeCalculator';

const appScreenTitles = [
  'Spine Height Loss Calculator',
  'Change Calculator'
];

function AppContent() {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const { themeMode, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light':
        return <LightMode />;
      case 'dark':
        return <DarkMode />;
      default:
        return <SettingsBrightness />;
    }
  };

  const renderCurrentPage = () => {
    switch (currentPageIndex) {
      case 0:
        return <SpineHeightCalculator />;
      case 1:
        return <ChangeCalculator />;
      default:
        return <SpineHeightCalculator />;
    }
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {appScreenTitles[currentPageIndex]}
          </Typography>
          <IconButton
            color="inherit"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {getThemeIcon()}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container 
        maxWidth="sm" 
        sx={{ 
          flex: 1, 
          py: 2,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {renderCurrentPage()}
      </Container>

      <BottomNavigation
        value={currentPageIndex}
        onChange={(_, newValue) => setCurrentPageIndex(newValue)}
        sx={{ borderTop: 1, borderColor: 'divider' }}
      >
        <BottomNavigationAction
          label="Height Loss"
          icon={<HeightIcon />}
        />
        <BottomNavigationAction
          label="Change"
          icon={<PercentIcon />}
        />
      </BottomNavigation>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
