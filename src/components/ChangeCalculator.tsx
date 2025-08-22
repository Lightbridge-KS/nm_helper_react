import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  IconButton,
  Alert,
  Snackbar
} from '@mui/material';
import {
  TrendingUp as CurrentIcon,
  History as PreviousIcon,
  ContentCopy as CopyIcon
} from '@mui/icons-material';
import { ChangeCalculator as Calculator } from '../utils/changeCalculator';

const ChangeCalculator: React.FC = () => {
  const [currentValue, setCurrentValue] = useState('');
  const [previousValue, setPreviousValue] = useState('');
  const [result, setResult] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleCalculate = () => {
    setResult('');
    setErrorMessage('');

    try {
      const current = parseFloat(currentValue.trim());
      const previous = parseFloat(previousValue.trim());

      if (isNaN(current) || isNaN(previous)) {
        throw new Error('Please enter valid numbers');
      }

      if (previous === 0) {
        throw new Error('Previous value cannot be zero');
      }

      const calculationResult = Calculator.change({
        current,
        previous
      });

      setResult(calculationResult);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  const handleCopyToClipboard = async () => {
    if (result) {
      try {
        await navigator.clipboard.writeText(result);
        setSnackbarOpen(true);
      } catch (error) {
        console.error('Failed to copy to clipboard:', error);
      }
    }
  };

  const handleClear = () => {
    setCurrentValue('');
    setPreviousValue('');
    setResult('');
    setErrorMessage('');
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleCalculate();
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
      <TextField
        fullWidth
        label="Current Value"
        placeholder="Current Value"
        value={currentValue}
        onChange={(e) => setCurrentValue(e.target.value)}
        onKeyPress={handleKeyPress}
        type="number"
        InputProps={{
          startAdornment: <CurrentIcon sx={{ mr: 1, color: 'text.secondary' }} />
        }}
        variant="outlined"
      />

      <TextField
        fullWidth
        label="Previous Value"
        placeholder="Previous Value"
        value={previousValue}
        onChange={(e) => setPreviousValue(e.target.value)}
        onKeyPress={handleKeyPress}
        type="number"
        InputProps={{
          startAdornment: <PreviousIcon sx={{ mr: 1, color: 'text.secondary' }} />
        }}
        variant="outlined"
      />

      <TextField
        fullWidth
        label="Report"
        placeholder="Calculation Report will appear here..."
        value={result}
        multiline
        minRows={3}
        InputProps={{
          readOnly: true,
          style: { fontFamily: 'monospace', fontSize: '14px' }
        }}
        variant="outlined"
      />

      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Button
          variant="contained"
          onClick={handleCalculate}
          sx={{ flex: 2, py: 1.5 }}
        >
          Generate
        </Button>
        <Button
          variant="outlined"
          onClick={handleClear}
          sx={{ px: 2, py: 1.5 }}
        >
          Clear
        </Button>
        <IconButton
          onClick={handleCopyToClipboard}
          disabled={!result}
          title="Copy Report"
        >
          <CopyIcon />
        </IconButton>
      </Box>

      {errorMessage && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {errorMessage}
        </Alert>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message="Report copied to clipboard"
      />
    </Box>
  );
};

export default ChangeCalculator;