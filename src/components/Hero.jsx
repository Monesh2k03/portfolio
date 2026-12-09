import { useEffect, useRef } from 'react';

// MUI components
import { Box, Button, Container, Stack, Tooltip, Typography } from '@mui/material';

import gsap from 'gsap';

// Our includes
import heroPortrait from '@/assets/images/monesh-portrait.png';
import { useSmoothScroll } from '@/context/SmoothScrollContext.jsx';
import personalData from '@/constants/personalData.js';
import { featuredSkills, skillIcons } from '@/constants/skillPresentation.js';

const Hero = () => {
	const { scrollTo } = useSmoothScroll();
	const heroRef = useRef(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.from('.hero-content > *, .hero-visual-shell', {
				y: 24,
				opacity: 0,
				duration: 0.8,
				stagger: 0.1,
				ease: 'power3.out',
				clearProps: 'transform,opacity'
			});
		}, heroRef);

		return () => context.revert();
	}, []);

	const handlePortraitPointerMove = (event) => {
		if (
			event.pointerType !== 'mouse' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const heroBounds = heroRef.current.getBoundingClientRect();

		heroRef.current.style.setProperty(
			'--pointer-x',
			`${((event.clientX - heroBounds.left) / heroBounds.width) * 100}%`
		);
		heroRef.current.style.setProperty(
			'--pointer-y',
			`${((event.clientY - heroBounds.top) / heroBounds.height) * 100}%`
		);
	};

	const handlePortraitPointerLeave = () => {
		heroRef.current.style.removeProperty('--pointer-x');
		heroRef.current.style.removeProperty('--pointer-y');
	};

	return (
		<Box component="section" className="hero" id="home" ref={heroRef}>
			<Container maxWidth="xl" className="hero-container">
				<Box className="hero-main-grid">
					<Box className="hero-content">
						<Stack
							direction="row"
							className="hero-eyebrow"
							sx={{ alignItems: 'center' }}
						>
							<Box className="eyebrow-line" />
							<Typography>{personalData.profile.role}</Typography>
						</Stack>

						<Typography component="h1" className="hero-title">
							Building thoughtful
							<Box component="span">digital experiences.</Box>
						</Typography>

						<Typography className="hero-description">
							{personalData.profile.hero.introduction}
						</Typography>

						<Stack
							direction="row"
							spacing={1.5}
							className="hero-actions"
						>
							<Button
								variant="contained"
								className="hero-primary-button"
								onClick={() => scrollTo('#experience')}
							>
								Explore my experience
								<Box component="span" className="button-arrow" aria-hidden="true">
									↗
								</Box>
							</Button>

							<Button
								variant="outlined"
								className="hero-secondary-button"
								onClick={() => scrollTo('#contact')}
							>
								Get in touch
							</Button>
						</Stack>

						<Stack
							direction="row"
							className="hero-meta"
							sx={{ alignItems: 'center' }}
						>
							<Box className="status-dot" />
							<Typography>{personalData.profile.availability}</Typography>
							<Box className="hero-meta-divider" />
							<Typography>{personalData.profile.location}</Typography>
						</Stack>
					</Box>

					<Box
						className="hero-visual-shell"
						onPointerMove={handlePortraitPointerMove}
						onPointerLeave={handlePortraitPointerLeave}
					>
						<Box className="hero-portrait-stage">
							<Box className="hero-skill-orbit">
								{featuredSkills.map((skill, index) => {
									const SkillIcon = skillIcons[skill.key || skill.name];
									const angle = -90 + (360 / featuredSkills.length) * index;

									return (
										<Tooltip
											key={skill.name}
											title={
												<Box component="span" className="hero-skill-tooltip-content">
													<Typography
														component="span"
														className="hero-skill-tooltip-title"
														style={{ color: skill.color }}
													>
														{skill.name}
													</Typography>
													<Typography
														component="span"
														className="hero-skill-tooltip-description"
													>
														{skill.detail}
													</Typography>
												</Box>
											}
											arrow
											placement="right"
											enterDelay={180}
											describeChild
											slotProps={{
												tooltip: { className: 'hero-skill-tooltip' }
											}}
										>
											<Box
												component="span"
												role="img"
												aria-label={skill.name}
												tabIndex={0}
												className="hero-skill-orbit-item"
												style={{ '--orbit-angle': `${angle}deg`, '--skill-color': skill.color }}
											>
												<Box
													component="span"
													className="hero-skill-orbit-badge"
													aria-hidden="true"
												>
													<SkillIcon fontSize="small" />
												</Box>
											</Box>
										</Tooltip>
									);
								})}
							</Box>
							<Box className="hero-portrait-frame">
								<Box
									component="img"
									src={heroPortrait}
									alt={`Portrait of ${personalData.profile.name}`}
									className="hero-portrait-image"
								/>
							</Box>
						</Box>
					</Box>
				</Box>
			</Container>
		</Box>
	);
};

export default Hero;
