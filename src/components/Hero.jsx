import { useEffect, useRef } from 'react';

// MUI components
import { Box, Button, Container, Stack, Typography } from '@mui/material';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import heroCity from '@/assets/images/hero-city.png';
import heroPortrait from '@/assets/images/monesh-portrait.png';
import { useSmoothScroll } from '@/context/SmoothScrollContext.jsx';
import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

// Main component
const Hero = () => {
	// Refs
	const heroRef = useRef(null);

	// Our hooks
	const { scrollTo } = useSmoothScroll();

	// Transition the editorial introduction into the cinematic story chapter.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.from('.hero-intro-item', {
				y: 34,
				opacity: 0,
				duration: 0.95,
				stagger: 0.09,
				ease: 'power3.out',
				clearProps: 'transform'
			});

			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: heroRef.current,
					start: 'top top',
					end: 'bottom bottom',
					scrub: 1.1
				}
			});

			timeline
				.fromTo(
					'.hero-background',
					{ opacity: 0, scale: 1.22, yPercent: 3 },
					{ opacity: 1, scale: 1, yPercent: -4, ease: 'none' },
					0.2
				)
				.fromTo(
					'.hero-portrait-shell',
					{ rotationX: 3, rotationY: -12, rotationZ: -2 },
					{ rotationX: -4, rotationY: 22, rotationZ: 3, ease: 'none' },
					0
				)
				.to(
					'.hero-portrait-shell',
					{ scale: 0.84, y: -54, ease: 'none' },
					0.16
				)
				.to(
					'.hero-sunset-glow',
					{ opacity: 0.38, scale: 1.12, ease: 'none' },
					0.25
				)
				.to(
					'.hero-overlay',
					{ opacity: 1, ease: 'none' },
					0.2
				)
				.to(
					'.hero-main-grid',
					{
						y: -80,
						scale: 0.98,
						opacity: 0,
						ease: 'none'
					},
					0.3
				)
				.to(
					'.hero-bottom',
					{
						opacity: 0,
						y: 24,
						ease: 'none'
					},
					0.3
				)
				.to(
					'.hero-scroll-indicator',
					{ opacity: 0, y: 24, ease: 'none' },
					0.3
				)
				.fromTo(
					'.hero-chapter-fade',
					{ opacity: 0 },
					{ opacity: 1, ease: 'none' },
					0.28
				)
				.fromTo(
					'.hero-chapter-stamp',
					{ opacity: 0, y: 54, scale: 0.94 },
					{ opacity: 1, y: 0, scale: 1, ease: 'none' },
					0.48
				);
		}, heroRef);

		return () => context.revert();
	}, []);

	// Render the introduction and cinematic hero scene.
	return (
		<Box
			component="section"
			className="hero"
			id="home"
			ref={heroRef}
		>
			<Box className="hero-stage">
				<Box
					className="hero-background"
					sx={{
						backgroundImage: `url(${heroCity})`
					}}
				/>

				<Box className="hero-sunset-glow" />
				<Box className="hero-overlay" />
				<Box className="hero-grain" />
				<Box className="hero-chapter-fade" />

				<Container maxWidth="xl" className="hero-container">
					<Box className="hero-header-spacer" />

					<Box className="hero-main-grid">
						<Box className="hero-content">
							<Stack
								direction="row"
								className="hero-eyebrow hero-intro-item"
								sx={{ alignItems: 'center' }}
							>
								<Box className="eyebrow-line" />
								<Typography>
									{personalData.profile.role}
								</Typography>
							</Stack>

							<Typography
								component="h1"
								className="hero-title hero-intro-item"
							>
								<Box component="span" className="hero-title-line">
									BUILDING
								</Box>
								<Box component="span" className="hero-title-accent">
									DIGITAL PRODUCTS.
								</Box>
							</Typography>

							<Typography className="hero-description hero-intro-item">
								{personalData.profile.hero.introduction}
							</Typography>

							<Stack
								direction="row"
								spacing={2}
								className="hero-actions hero-intro-item"
							>
								<Button
									variant="contained"
									className="hero-primary-button"
									onClick={() => scrollTo('#experience')}
								>
									VIEW EXPERIENCE
									<Box component="span" className="button-arrow">
										↗
									</Box>
								</Button>

								<Button
									variant="outlined"
									className="hero-secondary-button"
									onClick={() => scrollTo('#contact')}
								>
									LET&apos;S TALK
								</Button>
							</Stack>
						</Box>

						<Box className="hero-visual-shell hero-intro-item">
							<Box className="hero-portrait-shell">
								<Box
									className="hero-portrait-orbit hero-portrait-orbit-primary"
									aria-hidden="true"
								/>
								<Box
									className="hero-portrait-orbit hero-portrait-orbit-secondary"
									aria-hidden="true"
								/>
								<Box className="hero-portrait-frame">
									<Box
										component="img"
										src={heroPortrait}
										alt={`Portrait of ${personalData.profile.name}`}
										className="hero-portrait-image"
									/>
								</Box>
								<Box className="hero-portrait-highlight" aria-hidden="true" />
							</Box>
						</Box>
					</Box>

					<Box className="hero-chapter-stamp" aria-hidden="true">
						<Typography className="chapter-stamp-eyebrow">
							CHAPTER 01 // MY STORY
						</Typography>
						<Typography className="chapter-stamp-title">
							{personalData.profile.hero.story}
						</Typography>
					</Box>

					<Stack
						direction="row"
						className="hero-bottom"
						sx={{
							alignItems: 'flex-end',
							justifyContent: 'space-between'
						}}
					>
						<Box>
							<Typography className="hero-bottom-label">
								LOCATION
							</Typography>
							<Typography className="hero-bottom-value">
								{personalData.profile.location.toUpperCase()}
							</Typography>
						</Box>

						<Stack
							className="hero-scroll-indicator"
							sx={{ alignItems: 'center' }}
						>
							<Typography className="scroll-label">
								SCROLL TO EXPLORE
							</Typography>

							<Box className="scroll-mouse">
								<Box className="scroll-wheel" />
							</Box>
						</Stack>

						<Box sx={{ textAlign: 'right' }}>
							<Typography className="hero-bottom-label">
								SPECIALIZATION
							</Typography>
							<Typography className="hero-bottom-value">
								{personalData.profile.hero.specialization}
							</Typography>
						</Box>
					</Stack>
				</Container>
			</Box>
		</Box>
	);
};

export default Hero;
