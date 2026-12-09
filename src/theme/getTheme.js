import { createTheme } from '@mui/material/styles';

const themeColorSets = {
	dark: {
		primary: {
			main: '#ff8b67',
			light: '#ffb394',
			dark: '#dc6845',
			contrastText: '#24130e'
		},
		secondary: {
			main: '#e7838c',
			light: '#f2a6ad',
			dark: '#c95f6a',
			contrastText: '#ffffff'
		},
		background: {
			default: '#101518',
			paper: '#171f22'
		},
		text: {
			primary: '#f5f3ed',
			secondary: '#a9b0ad'
		},
		divider: 'rgba(245, 243, 237, 0.13)',
		cardBorder: 'rgba(245, 243, 237, 0.12)',
		dialogBackground: '#171f22',
		dialogBorder: 'rgba(245, 243, 237, 0.13)'
	},
	light: {
		primary: {
			main: '#bd5436',
			light: '#d57354',
			dark: '#963f28',
			contrastText: '#ffffff'
		},
		secondary: {
			main: '#6959a5',
			light: '#8475bf',
			dark: '#514284',
			contrastText: '#ffffff'
		},
		background: {
			default: '#f4f3ef',
			paper: '#ffffff'
		},
		text: {
			primary: '#252a27',
			secondary: '#68706b'
		},
		divider: '#dddcd6',
		cardBorder: '#dddcd6',
		dialogBackground: '#ffffff',
		dialogBorder: '#dddcd6'
	}
};

// Create the MUI theme and component surfaces for the active color scheme.
const getTheme = (mode = 'dark') => {
	const themeMode = mode === 'light' ? 'light' : 'dark';
	const themeColors = themeColorSets[themeMode];

	return createTheme({
		palette: {
			mode: themeMode,
			primary: themeColors.primary,
			secondary: themeColors.secondary,
			background: themeColors.background,
			text: themeColors.text,
			divider: themeColors.divider
		},
		typography: {
			fontFamily: 'Inter, Arial, sans-serif',
			htmlFontSize: 16,
			h1: { fontWeight: 900, letterSpacing: '-0.05em' },
			h2: { fontWeight: 900, letterSpacing: '-0.04em' },
			h3: { fontWeight: 800, letterSpacing: '-0.03em' },
			h4: { fontWeight: 700 },
			h5: { fontWeight: 700 },
			h6: { fontWeight: 700 },
			body1: { fontWeight: 400, lineHeight: 1.75 },
			body2: { fontWeight: 400, lineHeight: 1.65 },
			button: {
				fontWeight: 800,
				letterSpacing: '0.06em',
				textTransform: 'uppercase'
			}
		},
		spacing: 8,
		shape: {
			borderRadius: 10
		},
		components: {
			MuiButton: {
				styleOverrides: {
					root: {
						borderRadius: 8
					}
				}
			},
			MuiCard: {
				styleOverrides: {
					root: {
						backgroundImage: 'none',
						border: `1px solid ${themeColors.cardBorder}`
					}
				}
			},
			MuiDialog: {
				styleOverrides: {
					paper: {
						backgroundColor: themeColors.dialogBackground,
						backgroundImage: 'none',
						border: `1px solid ${themeColors.dialogBorder}`
					}
				}
			}
		}
	});
};

export default getTheme;
