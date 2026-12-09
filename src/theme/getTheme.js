
import { createTheme } from '@mui/material/styles'

const getTheme = (mode = 'dark') =>
	createTheme({
		palette: {
			mode,
			primary: {
				main: '#3B82F6',
				light: '#60A5FA',
				dark: '#2563EB',
				contrastText: '#FFFFFF',
			},
			secondary: {
				main: '#A78BFA',
			},
			background: (mode === 'dark') ? {
				default: '#0F172A',
				paper: '#1E293B',
			}
			: {
				default: '#F8FAFC',
				paper: '#FFFFFF',
			},
			text: (mode === 'dark') ? {
				primary: '#F8FAFC',
				secondary: '#94A3B8',
			}
			: {
				primary: '#0F172A',
				secondary: '#64748B',
			},
			divider: (mode === 'dark') ? '#334155' : '#E2E8F0',
		},

		typography: {
			fontFamily: 'Inter, sans-serif',
			htmlFontSize: 15,
			h1: { fontWeight: 700, letterSpacing: '-0.04em' },
			h2: { fontWeight: 700, letterSpacing: '-0.03em' },
			h3: { fontWeight: 600 },
			h4: { fontWeight: 600 },
			h5: { fontWeight: 600 },
			h6: { fontWeight: 600 },
			body1: { fontWeight: 400, lineHeight: 1.7 },
			body2: { fontWeight: 400, lineHeight: 1.6 },
			button: {
				fontWeight: 600,
				textTransform: 'none',
			},
		},
		spacing: 4,
		shape: {
			borderRadius: 12,
		},
		components: {
			MuiButton: {
				styleOverrides: {
					root: {
						borderRadius: 8,
						padding: '10px 20px',
					},
				},
			},
			MuiCard: {
				styleOverrides: {
					root: {
						backgroundImage: 'none',
						border: `1px solid ${(mode === 'dark') ? '#334155' : '#E2E8F0'}`,
					},
				},
			},
		},
	})

export default getTheme;
