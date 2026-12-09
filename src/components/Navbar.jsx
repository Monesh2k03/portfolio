import { useEffect, useState } from 'react';

// MUI components
import {
	Box,
	Button,
	Container,
	Drawer,
	IconButton,
	Stack,
	Typography
} from '@mui/material';

// MUI icons
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import SettingsBrightnessRoundedIcon from '@mui/icons-material/SettingsBrightnessRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

// Our includes
import { useSmoothScroll } from '@/context/SmoothScrollContext.jsx';
import { useThemeMode } from '@/context/ThemeContext.jsx';
import personalData from '@/constants/personalData.js';

const themeIconComponents = {
	system: SettingsBrightnessRoundedIcon,
	light: LightModeRoundedIcon,
	dark: DarkModeRoundedIcon
};

// Main component
const Navbar = () => {
	// States
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 48);

	// Our hooks
	const { activeSection, progressBarRef, scrollTo } = useSmoothScroll();
	const { mode, themePreference, cycleThemePreference } = useThemeMode();
	const ThemePreferenceIcon = themeIconComponents[themePreference];

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 48);

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	// Close the mobile menu and scroll to the requested section.
	const handleNavigate = (href) => {
		setDrawerOpen(false);
		scrollTo(href);
	};

	// Render the fixed navigation and responsive mobile drawer.
	return (
		<>
			<Box component="header" className="hud-header-wrapper">
				<Box className="scroll-progress-track">
					<Box className="scroll-progress-bar" ref={progressBarRef} />
				</Box>

				<Container
					maxWidth="xl"
					className={`hud-header-container${isScrolled ? ' is-scrolled' : ''}`}
				>
					<Stack
						direction="row"
						className="hero-header"
						sx={{
							alignItems: 'center',
							justifyContent: 'space-between'
						}}
					>
						<Button
							onClick={() => handleNavigate('#home')}
							className="hero-logo-button"
							disableRipple
						>
							<Typography className="hero-logo">
								MONESH<span>.</span>
							</Typography>
						</Button>

						<Stack
							component="nav"
							direction="row"
							className="hero-navigation"
							spacing={0.5}
						>
							{personalData.navigation.map((item) => {
								const isActive = activeSection === item.id;
								return (
									<Button
										key={item.id}
										onClick={() => handleNavigate(item.href)}
										className={`hero-nav-button ${isActive ? 'active' : ''}`}
									>
										{item.label}
									</Button>
								);
							})}
						</Stack>

						<Stack
							direction="row"
							spacing={1.5}
							sx={{ alignItems: 'center' }}
						>
							<Box className="hero-header-label">
								<Box className="status-dot" />
								<Typography>{personalData.profile.availability}</Typography>
							</Box>

							<IconButton
								aria-label={`Theme preference: ${themePreference}, currently ${mode}. Change theme`}
								title={`Theme: ${themePreference} (${mode})`}
								onClick={cycleThemePreference}
								className="theme-toggle-button"
								size="small"
							>
								<ThemePreferenceIcon fontSize="small" />
							</IconButton>

							<IconButton
								aria-label="Open navigation menu"
								onClick={() => setDrawerOpen(true)}
								className="mobile-menu-button"
							>
								<MenuRoundedIcon />
							</IconButton>
						</Stack>
					</Stack>
				</Container>
			</Box>

			<Drawer
				anchor="right"
				open={drawerOpen}
				onClose={() => setDrawerOpen(false)}
				slotProps={{
					paper: {
						className: 'mobile-nav-drawer'
					}
				}}
			>
				<Stack
					sx={{ height: '100%', p: 3, justifyContent: 'space-between' }}
				>
					<Box>
						<Stack
							direction="row"
							spacing={1}
							sx={{
								mb: 4,
								alignItems: 'center',
								justifyContent: 'space-between'
							}}
						>
							<Typography className="hero-logo">
								MONESH<span>.</span>
							</Typography>
							<IconButton
								aria-label="Close navigation menu"
								onClick={() => setDrawerOpen(false)}
								sx={{ color: '#ffffff' }}
							>
								<CloseRoundedIcon />
							</IconButton>
						</Stack>

						<Stack spacing={1.5}>
							{personalData.navigation.map((item, index) => {
								const isActive = activeSection === item.id;
								return (
									<Button
										key={item.id}
										onClick={() => handleNavigate(item.href)}
										className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
										fullWidth
									>
										<Box component="span" className="mobile-drawer-index">
											0{index + 1}
										</Box>
										<Box component="span">{item.label}</Box>
									</Button>
								);
							})}
						</Stack>
					</Box>

					<Box className="mobile-drawer-footer">
						<Stack
							direction="row"
							spacing={1}
							sx={{ mb: 1, alignItems: 'center' }}
						>
							<Box className="status-dot" />
							<Typography className="drawer-status-text">
								{personalData.profile.availability}
							</Typography>
						</Stack>
						<Typography className="drawer-meta-text">
							{personalData.profile.location}
						</Typography>
					</Box>
				</Stack>
			</Drawer>
		</>
	);
};

export default Navbar;
