import React from 'react';
import ReactDOM from 'react-dom/client';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import App from './App.jsx';
import { ThemeProviderContext } from '@/context/ThemeContext.jsx';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext.jsx';

import 'lenis/dist/lenis.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<ThemeProviderContext>
			<LocalizationProvider dateAdapter={AdapterDayjs}>
				<SmoothScrollProvider>
					<App />
				</SmoothScrollProvider>
			</LocalizationProvider>
		</ThemeProviderContext>
	</React.StrictMode>
);
