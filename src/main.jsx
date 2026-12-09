import React from 'react';
import ReactDOM from 'react-dom/client';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import App from './App.jsx';
import { ThemeProviderContext } from '@/context/ThemeContext.jsx';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext.jsx';

import 'lenis/dist/lenis.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';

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
