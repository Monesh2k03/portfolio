import { useEffect, useRef } from 'react';

import { Box, Container, Stack, Typography } from '@mui/material';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

const EducationSection = () => {
	const sectionRef = useRef(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return undefined;
		}

		const context = gsap.context(() => {
			gsap.from('.section-eyebrow, .education-table-heading', {
				y: 20,
				opacity: 0,
				duration: 0.65,
				stagger: 0.12,
				ease: 'power3.out',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 76%',
					once: true
				}
			});

			gsap.from('.education-table tbody tr', {
				y: 18,
				opacity: 0,
				duration: 0.55,
				stagger: 0.1,
				ease: 'power3.out',
				clearProps: 'transform,opacity',
				scrollTrigger: {
					trigger: '.education-table-scroll',
					start: 'top 86%',
					once: true
				}
			});
		}, sectionRef);

		return () => context.revert();
	}, []);

	return (
		<Box
			component="section"
			id="education"
			className="portfolio-section education-section"
			ref={sectionRef}
		>
			<Container maxWidth="xl" className="section-container">
				<Stack
					direction="row"
					className="section-eyebrow"
					sx={{ alignItems: 'center' }}
				>
					<Box className="eyebrow-line" />
					<Typography>03 // EDUCATION</Typography>
				</Stack>
				<Typography component="h2" className="education-table-heading">
					Education &amp; qualifications
				</Typography>

				<Box className="education-table-scroll">
					<table className="education-table" aria-label="Education details">
						<thead>
							<tr>
								<th scope="col">Qualification</th>
								<th scope="col">Institution</th>
								<th scope="col">Board / University</th>
								<th scope="col">Year completed</th>
								<th scope="col">Marks</th>
							</tr>
						</thead>
						<tbody>
							{personalData.education.map((item) => (
								<tr key={item.qualification}>
									<th scope="row">{item.qualification}</th>
									<td>{item.institution}</td>
									<td>{item.board}</td>
									<td>{item.completionYear}</td>
									<td>{item.result}</td>
								</tr>
							))}
						</tbody>
					</table>
				</Box>
			</Container>
		</Box>
	);
};

export default EducationSection;
