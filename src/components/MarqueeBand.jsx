import { useEffect, useRef } from 'react';

// MUI components
import { Box, Typography } from '@mui/material';

// Animation libraries
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Our includes
import personalData from '@/constants/personalData.js';

gsap.registerPlugin(ScrollTrigger);

const duplicatedMarqueeItems = [...personalData.marqueeItems, ...personalData.marqueeItems];

// Main component
const MarqueeBand = () => {
	// Refs
	const bandRef = useRef(null);
	const trackRef = useRef(null);

	// Run the marquee continuously and react to the visitor's scroll speed.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion || !trackRef.current) {
			return undefined;
		}

		const context = gsap.context(() => {
			const tween = gsap.to(trackRef.current, {
				xPercent: -50,
				duration: 28,
				ease: 'none',
				repeat: -1
			});

			ScrollTrigger.create({
				trigger: bandRef.current,
				start: 'top bottom',
				end: 'bottom top',
				onUpdate: (self) => {
					const velocity = Math.min(Math.abs(self.getVelocity()) / 350, 3.5);
					tween.timeScale(1 + velocity);
				}
			});
		}, bandRef);

		return () => context.revert();
	}, []);

	// Render duplicated labels for a seamless animated ticker.
	return (
		<Box className="marquee-band" ref={bandRef} aria-hidden="true">
			<Box className="marquee-track" ref={trackRef}>
				{duplicatedMarqueeItems.map((label, index) => (
					<Box className="marquee-item" key={`${label}-${index}`}>
						<Typography className="marquee-text">{label}</Typography>
						<Box className="marquee-separator" />
					</Box>
				))}
			</Box>
		</Box>
	);
};

export default MarqueeBand;
