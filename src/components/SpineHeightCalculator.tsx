import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  IconButton,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar
} from '@mui/material';
import {
  SentimentSatisfiedAlt as HappyIcon,
  SentimentDissatisfied as SadIcon,
  ContentCopy as CopyIcon,
  InfoOutlined as InfoIcon
} from '@mui/icons-material';
import { SpineHeightCalculator as Calculator } from '../utils/spineHeightCalculator';

const SpineHeightCalculator: React.FC = () => {
  const [normalHeight, setNormalHeight] = useState('');
  const [collapsedHeight, setCollapsedHeight] = useState('');
  const [result, setResult] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const parseInput = (input: string): number[] => {
    if (input.trim() === '') {
      throw new Error('Input cannot be empty');
    }

    const splitPattern = /[,\s]+/;

    try {
      if (splitPattern.test(input)) {
        return input
          .split(splitPattern)
          .map(s => parseFloat(s.trim()))
          .filter(value => value >= 0 && !isNaN(value));
      } else {
        const value = parseFloat(input.trim());
        if (value < 0 || isNaN(value)) {
          throw new Error('Height cannot be negative');
        }
        return [value];
      }
    } catch (e) {
      throw new Error('Invalid number format');
    }
  };

  const handleCalculate = () => {
    setResult('');
    setErrorMessage('');

    try {
      const normalValues = parseInput(normalHeight);
      const collapsedValues = parseInput(collapsedHeight);

      if (normalValues.length === 0 || collapsedValues.length === 0) {
        throw new Error('Please enter valid height values');
      }

      const normalSum = normalValues.reduce((a, b) => a + b, 0);
      const collapsedSum = collapsedValues.reduce((a, b) => a + b, 0);

      if (normalSum < collapsedSum) {
        throw new Error('Collapsed height must be less than normal height');
      }

      const calculationResult = Calculator.spineHtLoss({
        normalCm: normalValues,
        collapsedCm: collapsedValues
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
    setNormalHeight('');
    setCollapsedHeight('');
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
        label="Normal Height"
        placeholder="Normal Height (cm)"
        value={normalHeight}
        onChange={(e) => setNormalHeight(e.target.value)}
        onKeyPress={handleKeyPress}
        InputProps={{
          startAdornment: <HappyIcon sx={{ mr: 1, color: 'text.secondary' }} />
        }}
        variant="outlined"
      />

      <TextField
        fullWidth
        label="Collapsed Height"
        placeholder="Collapsed Height (cm)"
        value={collapsedHeight}
        onChange={(e) => setCollapsedHeight(e.target.value)}
        onKeyPress={handleKeyPress}
        InputProps={{
          startAdornment: <SadIcon sx={{ mr: 1, color: 'text.secondary' }} />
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
          readOnly: false,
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
          onClick={() => setInfoDialogOpen(true)}
          size="small"
          title="How to use"
        >
          <InfoIcon />
        </IconButton>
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

      <Dialog open={infoDialogOpen} onClose={() => setInfoDialogOpen(false)}>
        <DialogTitle>How to use</DialogTitle>
        <DialogContent>
          <Typography paragraph>
            • Input height in centimeter (e.g. 10)
          </Typography>
          <Typography paragraph>
            • Comma-separated value to calculate mean (e.g. 10, 12)
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInfoDialogOpen(false)}>OK</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message="Report copied to clipboard"
      />
    </Box>
  );
};

export default SpineHeightCalculator;