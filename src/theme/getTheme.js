import { createTheme } from '@mui/material/styles';

const themeColorSets = {
	dark: {
		primary: {
			main: '#aaa0ff',
			light: '#c4beff',
			dark: '#8275e8',
			contrastText: '#17152b'
		},
		secondary: {
			main: '#79e2db',
			light: '#a0f1eb',
			dark: '#4abbb4',
			contrastText: '#102424'
		},
		background: {
			default: '#101321',
			paper: '#191d30'
		},
		text: {
			primary: '#f4f4fc',
			secondary: '#adb2cb'
		},
		divider: '#353a57',
		cardBorder: '#353a57',
		dialogBackground: '#191d30',
		dialogBorder: '#353a57'
	},
	light: {
		primary: {
			main: '#5b48d6',
			light: '#7967e8',
			dark: '#4332ae',
			contrastText: '#ffffff'
		},
		secondary: {
			main: '#087e8b',
			light: '#2798a5',
			dark: '#05626c',
			contrastText: '#ffffff'
		},
		background: {
			default: '#f5f2ec',
			paper: '#fffdfa'
		},
		text: {
			primary: '#201b31',
			secondary: '#716b7e'
		},
		divider: '#e3dfea',
		cardBorder: '#e3dfea',
		dialogBackground: '#fffdfa',
		dialogBorder: '#e3dfea'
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
			fontFamily: '"Manrope", Arial, sans-serif',
			htmlFontSize: 16,
			h1: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 900, letterSpacing: '-0.05em' },
			h2: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 900, letterSpacing: '-0.04em' },
			h3: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 800, letterSpacing: '-0.03em' },
			h4: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 700 },
			h5: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 700 },
			h6: { fontFamily: 'Outfit, Manrope, sans-serif', fontWeight: 700 },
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
