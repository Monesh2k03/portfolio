// MUI components
import { Box, Button, Container, Stack, Typography } from '@mui/material';

// MUI icons
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';

// Our includes
import { useSmoothScroll } from '@/context/SmoothScrollContext.jsx';
import personalData from '@/constants/personalData.js';

// Main component
const Footer = () => {
	// Our hooks
	const { scrollTo } = useSmoothScroll();

	// Render the portfolio footer and reusable section navigation.
	return (
		<Box component="footer" className="portfolio-footer">
			<Container maxWidth="xl" className="section-container">
				<Stack
					direction={{ xs: 'column', md: 'row' }}
					spacing={3}
					sx={{
						alignItems: { xs: 'flex-start', md: 'center' },
						justifyContent: 'space-between'
					}}
				>
					<Box>
						<Typography className="hero-logo">
							MONESH<span>.</span>
						</Typography>
						<Typography className="footer-tagline">
							{personalData.profile.role} • {personalData.profile.location}
						</Typography>
					</Box>

					<Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
						{personalData.navigation.map((item) => (
							<Button
								key={item.id}
								onClick={() => scrollTo(item.href)}
								className="footer-nav-link"
							>
								{item.label}
							</Button>
						))}
					</Stack>

					<Button
						onClick={() => scrollTo(0)}
						className="back-to-top-button"
						endIcon={<KeyboardArrowUpRoundedIcon fontSize="small" />}
					>
						BACK TO TOP
					</Button>
				</Stack>

				<Stack
					direction={{ xs: 'column', sm: 'row' }}
					spacing={1}
					className="footer-bottom-bar"
					sx={{
						justifyContent: 'space-between',
						alignItems: { xs: 'flex-start', sm: 'center' }
					}}
				>
					<Typography className="footer-legal">
						© {new Date().getFullYear()} {personalData.profile.name.toUpperCase()}.
					</Typography>
					<Typography className="footer-legal">
						{personalData.profile.location}
					</Typography>
				</Stack>
			</Container>
		</Box>
	);
};

export default Footer;
