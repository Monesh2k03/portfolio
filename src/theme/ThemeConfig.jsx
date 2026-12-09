
import { useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import getTheme from './getTheme.js';

function ThemeConfig({ children }) {
	const [mode, setMode] = useState('dark');

	const theme = getTheme(mode);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			{children({ mode, setMode })}
		</ThemeProvider>
	);
}

export default ThemeConfig;
