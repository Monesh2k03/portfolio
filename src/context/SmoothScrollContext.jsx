// React hooks
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState
} from 'react';

// Scroll libraries
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Shared smooth-scroll context
const SmoothScrollContext = createContext(null);

const sectionIds = ['home', 'about', 'experience', 'education', 'contact'];

// Main provider
export function SmoothScrollProvider({ children }) {
	// States
	const [activeSection, setActiveSection] = useState('home');

	// Refs
	const lenisRef = useRef(null);
	const progressBarRef = useRef(null);

	// Synchronize Lenis scrolling with GSAP and track the active page section.
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reducedMotion) {
			return undefined;
		}

		const lenis = new Lenis({
			lerp: 0.15,
			smoothWheel: true,
			wheelMultiplier: 1,
			touchMultiplier: 1.2
		});

		lenisRef.current = lenis;

		const handleScroll = (instance) => {
			ScrollTrigger.update();

			if (progressBarRef.current) {
				const progress = Math.min(Math.max(instance.progress || 0, 0), 1);
				progressBarRef.current.style.transform = `scaleX(${progress})`;
			}
		};

		lenis.on('scroll', handleScroll);

		const updateTicker = (time) => {
			lenis.raf(time * 1000);
		};

		gsap.ticker.add(updateTicker);
		gsap.ticker.lagSmoothing(0);

		const triggers = sectionIds.map((id) => {
			const element = document.getElementById(id);
			if (!element) {
				return null;
			}

			return ScrollTrigger.create({
				trigger: element,
				start: 'top 45%',
				end: 'bottom 45%',
				onEnter: () => setActiveSection(id),
				onEnterBack: () => setActiveSection(id)
			});
		}).filter(Boolean);

		return () => {
			triggers.forEach((trigger) => trigger.kill());
			gsap.ticker.remove(updateTicker);
			lenis.off('scroll', handleScroll);
			lenis.destroy();
			lenisRef.current = null;
		};
	}, []);

	// Scroll to a selector or absolute document position.
	const scrollTo = useCallback((target, options = {}) => {
		const lenis = lenisRef.current;

		if (lenis) {
			lenis.scrollTo(target, {
				offset: -24,
				duration: 1.05,
				...options
			});
			return;
		}

		if (typeof target === 'string') {
			const element = document.querySelector(target);
			if (element) {
				const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
					? 'auto'
					: 'smooth';
				element.scrollIntoView({ behavior });
			}
			return;
		}

		if (typeof target === 'number') {
			const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
				? 'auto'
				: 'smooth';
			window.scrollTo({ top: target, behavior });
		}
	}, []);

	const value = useMemo(() => ({
		activeSection,
		progressBarRef,
		scrollTo
	}), [activeSection, scrollTo]);

	// Provide shared scroll state and navigation to descendant components.
	return (
		<SmoothScrollContext.Provider value={value}>
			{children}
		</SmoothScrollContext.Provider>
	);
}

// Read the shared scroll context and fail clearly outside its provider.
export function useSmoothScroll() {
	const context = useContext(SmoothScrollContext);
	if (!context) {
		throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
	}
	return context;
}
