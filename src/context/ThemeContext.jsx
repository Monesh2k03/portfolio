
import { createContext, useContext, useMemo, useState } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import getTheme from '@/theme/getTheme.js'

const ThemeContext = createContext(null);

export function ThemeProviderContext({ children }) {
	const [mode, setMode] = useState('dark');

	const theme = useMemo(() => getTheme(mode), [mode]);

	const toggleTheme = () => {
		setMode((prevMode) => ((prevMode === 'dark') ? 'light' : 'dark'))
	};

	const contextValue = useMemo(() => ({
		mode,
		setMode,
		toggleTheme,
	}), [mode]);

	return (
		<ThemeContext.Provider value={contextValue}>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				{children}
			</ThemeProvider>
		</ThemeContext.Provider>
	)
};

export function useThemeMode() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useThemeMode must be used within ThemeProvider')
	}
	return context
};
