import { useEffect, useRef } from 'react';

// MUI components
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import personalData from '@/constants/personalData.js';
import { skillColors, skillIcons } from '@/constants/skillPresentation.js';

gsap.registerPlugin(ScrollTrigger);

const updateSkillTilePointer = (event) => {
	if (event.pointerType === 'touch') {
		return;
	}

	const bounds = event.currentTarget.getBoundingClientRect();
	const x = (event.clientX - bounds.left) / bounds.width;
	const y = (event.clientY - bounds.top) / bounds.height;

	event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`);
	event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`);
	event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 3}deg`);
	event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 3}deg`);
};

const resetSkillTilePointer = (event) => {
	event.currentTarget.style.removeProperty('--pointer-x');
	event.currentTarget.style.removeProperty('--pointer-y');
	event.currentTarget.style.removeProperty('--tilt-x');
	event.currentTarget.style.removeProperty('--tilt-y');
};

// Main component
const ExperienceSection = () => {
	// Refs
	const sectionRef = useRef(null);

	// Animate the career timeline and related resume sections on entry.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.fromTo(
				'.timeline-rail-fill',
				{ scaleY: 0 },
				{
					scaleY: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: '.experience-timeline',
						start: 'top 72%',
						end: 'bottom 68%',
						scrub: true
					}
				}
			);

			gsap.utils.toArray('.timeline-card').forEach((timelineCard) => {
				gsap.fromTo(
					timelineCard,
					{ opacity: 0 },
					{
						opacity: 1,
						ease: 'none',
						scrollTrigger: {
							trigger: timelineCard,
							start: 'top 90%',
							end: 'top 58%',
							scrub: true
						}
					}
				);
			});

			gsap.utils.toArray('.resume-detail-card').forEach((detailCard) => {
				gsap.fromTo(
					detailCard,
					{ y: 36, opacity: 0, scale: 0.97 },
					{
						y: 0,
						opacity: 1,
						scale: 1,
						ease: 'none',
						scrollTrigger: {
							trigger: detailCard,
							start: 'top 92%',
							end: 'top 64%',
							scrub: true
						}
					}
				);
			});

			gsap.fromTo(
				'.skill-tile',
				{ opacity: 0 },
				{
					opacity: 1,
					stagger: 0.035,
					ease: 'none',
					scrollTrigger: {
						trigger: '.skills-showcase',
						start: 'top 88%',
						end: 'bottom 60%',
						scrub: true
					}
				}
			);
		}, sectionRef);

		return () => context.revert();
	}, []);

	// Render work history, skills, and training from the profile data.
	return (
		<Box
			component="section"
			id="experience"
			className="portfolio-section experience-section"
			ref={sectionRef}
		>
			<Container maxWidth="xl" className="section-container">
				<Box sx={{ mb: 6 }}>
					<Stack
						direction="row"
						className="section-eyebrow"
						sx={{ alignItems: 'center' }}
					>
						<Box className="eyebrow-line" />
						<Typography>02 // EXPERIENCE</Typography>
					</Stack>
					<Typography component="h2" className="section-heading">
						CAREER <span>&amp; BACKGROUND.</span>
					</Typography>
				</Box>

				<Grid container spacing={5} sx={{ alignItems: 'flex-start' }}>
					<Grid size={{ xs: 12, lg: 7 }}>
						<Box className="experience-timeline">
							<Box className="timeline-rail">
								<Box className="timeline-rail-fill" />
							</Box>

							<Stack spacing={3}>
								{personalData.experience.map((item) => (
									<Box
										key={`${item.period}-${item.role}`}
										className="timeline-card"
									>
										<Box className="timeline-node" />

										<Stack
											direction={{ xs: 'column', sm: 'row' }}
											spacing={1}
											sx={{
												mb: 1.5,
												justifyContent: 'space-between',
												alignItems: { xs: 'flex-start', sm: 'center' }
											}}
										>
											<Typography className="timeline-period">
												{item.period}
											</Typography>
											<Typography className="timeline-location">
												{item.company}
												{item.location ? ` · ${item.location}` : ''}
											</Typography>
										</Stack>

										<Typography component="h3" className="timeline-role">
											{item.role}
										</Typography>

										<Typography className="timeline-summary">
											{item.summary}
										</Typography>

										<Stack
											direction="row"
											spacing={1}
											useFlexGap
											sx={{ mt: 2, flexWrap: 'wrap' }}
										>
											{item.tags.map((tag) => (
												<Chip
													key={tag}
													label={tag}
													className="technology-chip"
												/>
											))}
										</Stack>
									</Box>
								))}
							</Stack>
						</Box>
					</Grid>

					<Grid size={{ xs: 12, lg: 5 }}>
						<Stack spacing={2.5} className="resume-details skills-showcase">
							<Box className="skills-board-intro">
								<Typography className="skills-board-kicker">
									CAPABILITY MAP / 01
								</Typography>
								<Typography component="h3" className="skills-board-title">
									From interface to API.
								</Typography>
							</Box>

							{personalData.skills.map((group) => (
								<Box
									key={group.category}
									className="stack-group-card resume-detail-card"
								>
									<Stack
										direction="row"
										className="skill-category-heading"
										sx={{ alignItems: 'center', justifyContent: 'space-between' }}
									>
										<Typography className="stack-category">
											{group.category}
										</Typography>
										<Typography className="skill-count">
											{String(group.items.length).padStart(2, '0')} SKILLS
										</Typography>
									</Stack>
									<Box component="ul" className="skills-grid">
										{group.items.map((skill) => {
											const SkillIcon = skillIcons[skill];

											return (
												<Box
													component="li"
													key={skill}
													className={`skill-tile${skill.length > 22 ? ' skill-tile-wide' : ''}`}
													style={{ '--skill-color': skillColors[skill] }}
													onPointerMove={updateSkillTilePointer}
													onPointerLeave={resetSkillTilePointer}
												>
													<Box className="skill-icon-shell" aria-hidden="true">
														<SkillIcon fontSize="small" />
													</Box>
													<Typography component="span" className="skill-name">
														{skill}
													</Typography>
												</Box>
											);
										})}
									</Box>
								</Box>
							))}

							{personalData.training.map((item) => (
								<Box
									key={item.name}
									className="stack-group-card resume-detail-card"
								>
									<Typography className="stack-category">
										TRAINING &amp; CERTIFICATION
									</Typography>
									<Typography className="education-qualification">
										{item.name}
									</Typography>
									<Typography className="education-institution">
										{item.provider} · {item.location}
									</Typography>
									<Typography className="education-period">
										{item.period} · {item.duration}
									</Typography>
								</Box>
							))}
						</Stack>
					</Grid>
				</Grid>

			</Container>
		</Box>
	);
};

export default ExperienceSection;
