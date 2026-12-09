import { useEffect, useRef, useState } from 'react';

// MUI components
import {
	Alert,
	Box,
	Button,
	Container,
	Grid,
	Snackbar,
	Stack,
	Typography
} from '@mui/material';

// MUI icons
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

// Main component
const ContactSection = () => {
	// States
	const [toast, setToast] = useState({ open: false, severity: 'success', text: '' });

	// Refs
	const sectionRef = useRef(null);

	// Copy the email address and show a useful fallback if clipboard access is blocked.
	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(personalData.profile.contact.email);
			setToast({
				open: true,
				severity: 'success',
				text: 'Email address copied to clipboard.'
			});
		} catch {
			setToast({
				open: true,
				severity: 'info',
				text: `Copy is unavailable here. Email: ${personalData.profile.contact.email}`
			});
		}
	};

	// Reveal the contact panel as it enters the viewport.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.from('.contact-reveal', {
				y: 36,
				opacity: 0,
				duration: 0.8,
				stagger: 0.12,
				ease: 'power3.out',
				clearProps: 'transform',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 78%',
					once: true
				}
			});
		}, sectionRef);

		return () => context.revert();
	}, []);

	// Render direct contact details without a non-functional submission form.
	return (
		<Box
			component="section"
			id="contact"
			className="portfolio-section contact-section"
			ref={sectionRef}
		>
			<Container maxWidth="xl" className="section-container">
				<Box className="contact-banner contact-reveal">
					<Stack
						direction="row"
						className="section-eyebrow"
						sx={{ alignItems: 'center' }}
					>
						<Box className="eyebrow-line" />
						<Typography>03 // CONTACT</Typography>
					</Stack>

					<Typography component="h2" className="contact-headline">
						LET&apos;S TALK ABOUT <span>WHAT&apos;S NEXT.</span>
					</Typography>

					<Typography className="contact-introduction">
						{personalData.profile.contact.introduction}
					</Typography>

					<Grid container spacing={2.5} sx={{ mt: 2 }}>
						<Grid size={{ xs: 12, md: 6 }}>
							<Box className="contact-meta-card">
								<Typography className="dossier-meta-label">EMAIL</Typography>
								<Stack
									direction="row"
									spacing={1}
									sx={{
										mt: 0.5,
										alignItems: 'center',
										justifyContent: 'space-between'
									}}
								>
									<Typography className="contact-email-text">
										{personalData.profile.contact.email}
									</Typography>
									<Button
										size="small"
										onClick={handleCopyEmail}
										className="copy-email-button"
										startIcon={<ContentCopyRoundedIcon fontSize="small" />}
									>
										COPY
									</Button>
								</Stack>
								<Button
									href={`mailto:${personalData.profile.contact.email}`}
									className="contact-direct-link"
									endIcon={<ArrowOutwardRoundedIcon fontSize="small" />}
								>
									SEND AN EMAIL
								</Button>
							</Box>
						</Grid>

						<Grid size={{ xs: 12, md: 6 }}>
							<Box className="contact-meta-card">
								<Typography className="dossier-meta-label">PHONE</Typography>
								<Typography className="contact-email-text" sx={{ mt: 0.5 }}>
									{personalData.profile.contact.phone}
								</Typography>
								<Button
									href={`tel:${personalData.profile.contact.phone.replace(/\s/g, '')}`}
									className="contact-direct-link"
									endIcon={<ArrowOutwardRoundedIcon fontSize="small" />}
								>
									CALL ME
								</Button>
							</Box>
						</Grid>
					</Grid>

					<Stack
						direction={{ xs: 'column', sm: 'row' }}
						spacing={1}
						className="contact-location-row"
						sx={{ justifyContent: 'space-between' }}
					>
						<Typography className="contact-meta-value">
							{personalData.profile.location}
						</Typography>
						<Typography className="contact-meta-value">
							OPEN TO FRONT-END / FULL-STACK ROLES
						</Typography>
					</Stack>
				</Box>
			</Container>

			<Snackbar
				open={toast.open}
				autoHideDuration={4500}
				onClose={() => setToast((previousToast) => ({
					...previousToast,
					open: false
				}))}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			>
				<Alert
					severity={toast.severity}
					variant="filled"
					onClose={() => setToast((previousToast) => ({
						...previousToast,
						open: false
					}))}
				>
					{toast.text}
				</Alert>
			</Snackbar>
		</Box>
	);
};

export default ContactSection;
