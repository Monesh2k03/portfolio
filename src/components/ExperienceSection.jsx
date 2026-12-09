import { useEffect, useRef } from 'react';

// MUI components
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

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
						scrub: 0.7
					}
				}
			);

			gsap.utils.toArray('.timeline-card').forEach((timelineCard) => {
				gsap.fromTo(
					timelineCard,
					{ x: -40, y: 30, opacity: 0, rotateY: -3, transformPerspective: 900 },
					{
						x: 0,
						y: 0,
						opacity: 1,
						rotateY: 0,
						ease: 'none',
						scrollTrigger: {
							trigger: timelineCard,
							start: 'top 90%',
							end: 'top 58%',
							scrub: 0.75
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
							scrub: 0.8
						}
					}
				);
			});
		}, sectionRef);

		return () => context.revert();
	}, []);

	// Render work history, skills, education, and training from the profile data.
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
						<Typography>02 // EXPERIENCE &amp; EDUCATION</Typography>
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
						<Stack spacing={2.5} className="resume-details">
							{personalData.skills.map((group) => (
								<Box
									key={group.category}
									className="stack-group-card resume-detail-card"
								>
									<Typography className="stack-category">
										{group.category}
									</Typography>
									<Stack
										direction="row"
										spacing={1}
										useFlexGap
										sx={{ flexWrap: 'wrap' }}
									>
										{group.items.map((skill) => (
											<Box key={skill} className="stack-pill">
												{skill}
											</Box>
										))}
									</Stack>
								</Box>
							))}

							<Box className="stack-group-card resume-detail-card">
								<Typography className="stack-category">EDUCATION</Typography>
								<Stack spacing={2}>
									{personalData.education.map((item) => (
										<Box key={item.qualification} className="education-item">
											<Stack
												direction="row"
												spacing={1}
												sx={{ justifyContent: 'space-between' }}
											>
												<Typography className="education-qualification">
													{item.qualification}
												</Typography>
												<Typography className="education-period">
													{item.period}
												</Typography>
											</Stack>
											<Typography className="education-institution">
												{item.institution}
												{item.location ? ` · ${item.location}` : ''}
											</Typography>
											<Typography className="education-result">
												{item.result}
											</Typography>
										</Box>
									))}
								</Stack>
							</Box>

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
