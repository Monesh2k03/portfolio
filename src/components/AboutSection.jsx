import { useEffect, useRef } from 'react';

// MUI components
import { Box, Container, Grid, Stack, Typography } from '@mui/material';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

// Main component
const AboutSection = () => {
	// Refs
	const sectionRef = useRef(null);

	// Reveal the profile details as they enter the viewport.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.from('.manifesto-headline', {
				y: 54,
				opacity: 0,
				duration: 0.9,
				ease: 'power3.out',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 72%',
					once: true
				}
			});

			gsap.from('.section-lead', {
				y: 28,
				opacity: 0,
				duration: 0.85,
				delay: 0.12,
				ease: 'power3.out',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 72%',
					once: true
				}
			});

			gsap.from('.about-reveal-card', {
				y: 36,
				opacity: 0,
				duration: 0.75,
				stagger: 0.1,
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

	// Render resume-based profile details and strengths.
	return (
		<Box
			component="section"
			id="about"
			className="portfolio-section about-section"
			ref={sectionRef}
		>
			<Container maxWidth="xl" className="section-container">
				<Grid container spacing={5} sx={{ alignItems: 'flex-start' }}>
					<Grid size={{ xs: 12, lg: 7 }}>
						<Stack
							direction="row"
							className="section-eyebrow"
							sx={{ alignItems: 'center' }}
						>
							<Box className="eyebrow-line" />
							<Typography>01 // ABOUT ME</Typography>
						</Stack>

						<Typography component="h2" className="manifesto-headline">
							ENGINEERING ROOTS. <span>FRONT-END FOCUS.</span>
						</Typography>

						<Typography className="section-lead">
							{personalData.profile.summary}
						</Typography>
					</Grid>

					<Grid size={{ xs: 12, lg: 5 }}>
						<Grid container spacing={2} className="stats-grid">
							{personalData.profile.hero.statistics.map((stat) => (
								<Grid size={{ xs: 6 }} key={stat.label}>
									<Box className="hud-stat-card about-reveal-card">
										<Typography className="stat-number">
											{stat.value}
										</Typography>
										<Typography className="stat-label">
											{stat.label}
										</Typography>
									</Box>
								</Grid>
							))}
						</Grid>
					</Grid>
				</Grid>

				<Box className="strengths-block">
					<Stack
						direction="row"
						className="section-eyebrow"
						sx={{ alignItems: 'center' }}
					>
						<Box className="eyebrow-line" />
						<Typography>WHAT I BRING</Typography>
					</Stack>

					<Grid container spacing={3} className="about-pillars-grid">
						{personalData.profile.strengths.map((strength, index) => (
							<Grid size={{ xs: 12, md: 4 }} key={strength}>
								<Box className="pillar-card about-reveal-card">
									<Typography className="pillar-code">
										{String(index + 1).padStart(2, '0')}
									</Typography>
									<Typography className="pillar-summary">
										{strength}
									</Typography>
								</Box>
							</Grid>
						))}
					</Grid>
				</Box>
			</Container>
		</Box>
	);
};

export default AboutSection;
