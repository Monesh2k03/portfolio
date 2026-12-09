import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useLayoutEffect,
	useMemo,
	useState
} from 'react';

// MUI components
import { CssBaseline, ThemeProvider } from '@mui/material';

// Our includes
import getTheme from '@/theme/getTheme.js';

const themeStorageKey = 'monesh-portfolio-theme';
const themePreferences = ['system', 'light', 'dark'];
const ThemeContext = createContext(null);

// Read the saved preference or follow the operating system by default.
const getInitialThemePreference = () => {
	const storedPreference = window.localStorage.getItem(themeStorageKey);
	return themePreferences.includes(storedPreference) ? storedPreference : 'system';
};

// Main provider
export function ThemeProviderContext({ children }) {
	// States
	const [themePreference, setThemePreference] = useState(getInitialThemePreference);
	const [systemMode, setSystemMode] = useState(() => (
		window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
	));

	const mode = themePreference === 'system' ? systemMode : themePreference;

	// Keep the selected system theme current when the OS appearance changes.
	useEffect(() => {
		const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleColorSchemeChange = (event) => {
			setSystemMode(event.matches ? 'dark' : 'light');
		};

		colorSchemeQuery.addEventListener('change', handleColorSchemeChange);
		return () => colorSchemeQuery.removeEventListener('change', handleColorSchemeChange);
	}, []);

	// Apply and persist the resolved theme before the browser paints the page.
	useLayoutEffect(() => {
		document.documentElement.dataset.theme = mode;
		window.localStorage.setItem(themeStorageKey, themePreference);

		const themeColorMeta = document.querySelector('meta[name="theme-color"]');
		if (themeColorMeta) {
			themeColorMeta.setAttribute('content', mode === 'dark' ? '#101321' : '#f5f2ec');
		}
	}, [mode, themePreference]);

	// Cycle through system, light, and dark theme preferences.
	const cycleThemePreference = useCallback(() => {
		setThemePreference((currentPreference) => {
			const currentIndex = themePreferences.indexOf(currentPreference);
			return themePreferences[(currentIndex + 1) % themePreferences.length];
		});
	}, []);

	const theme = useMemo(() => getTheme(mode), [mode]);
	const contextValue = useMemo(() => ({
		mode,
		themePreference,
		cycleThemePreference
	}), [mode, themePreference, cycleThemePreference]);

	// Provide the resolved MUI theme and user preference to the application.
	return (
		<ThemeContext.Provider value={contextValue}>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				{children}
			</ThemeProvider>
		</ThemeContext.Provider>
	);
}

// Read the current theme and its switching controls.
export function useThemeMode() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useThemeMode must be used within ThemeProvider');
	}
	return context;
}
