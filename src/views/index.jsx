// MUI components
import { Box } from '@mui/material';

// Our includes
import Navbar from '@/components/Navbar.jsx';
import Hero from '@/components/Hero.jsx';
import MarqueeBand from '@/components/MarqueeBand.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import ExperienceSection from '@/components/ExperienceSection.jsx';
import EducationSection from '@/components/EducationSection.jsx';
import ContactSection from '@/components/ContactSection.jsx';
import Footer from '@/components/Footer.jsx';

// Main component
const Views = () => {
	// Render the page sections in their intended scroll order.
	return (
		<Box className="portfolio-shell">
			<Navbar />
			<Box component="main">
				<Hero />
				<MarqueeBand />
				<AboutSection />
				<ExperienceSection />
				<EducationSection />
				<ContactSection />
			</Box>
			<Footer />
		</Box>
	);
};

export default Views;
