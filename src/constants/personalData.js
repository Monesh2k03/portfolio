const personalData = {
	profile: {
		name: 'Monesh',
		role: 'Front-End Developer | React | Java Full Stack',
		location: 'Chennai, Tamil Nadu, India',
		availability: 'OPEN TO OPPORTUNITIES',
		summary: `Front-End Developer and Module Lead with 1.5 years of hands-on experience
		building React interfaces, reusable components, and REST API integrations while
		guiding a two-developer team. Skilled in JavaScript, React, Java, and Spring Boot,
		with a strong engineering foundation from a Mechanical background and 3 years
		of industrial experience. Learns new technologies quickly and takes ownership
		of front-end delivery. Seeking a Front-End / Full Stack Developer role where I
		can grow and contribute to larger products.`,
		hero: {
			introduction: 'Building clear, dependable front-end experiences with React, JavaScript, and a strong engineering foundation.',
			story: 'FROM MECHANICAL ENGINEERING TO FRONT-END LEADERSHIP.',
			specialization: 'REACT • JAVA FULL STACK',
			statistics: [
				{ value: '1.5+', label: 'YEARS IN FRONT-END DEVELOPMENT' },
				{ value: '3', label: 'YEARS IN INDUSTRIAL EXPERIENCE' },
				{ value: '2', label: 'FRONT-END DEVELOPERS GUIDED' },
				{ value: 'API', label: 'FRONT-END INTEGRATION' }
			]
		},
		contact: {
			email: 'mone2k03@gmail.com',
			phone: '+91 9385971252',
			introduction: `Seeking a Front-End / Full Stack Developer role where I can grow
			and contribute to larger products.`
		},
		strengths: [
			'Quick self-learner who researches and solves problems independently',
			'Ownership and team leadership',
			'Strong technical curiosity about how software and systems work'
		]
	},
	navigation: [
		{ id: 'home', label: 'HOME', href: '#home' },
		{ id: 'about', label: 'ABOUT', href: '#about' },
		{ id: 'experience', label: 'EXPERIENCE', href: '#experience' },
		{ id: 'education', label: 'EDUCATION', href: '#education' },
		{ id: 'contact', label: 'CONTACT', href: '#contact' }
	],
	marqueeItems: [
		'FRONT-END DEVELOPMENT',
		'REACT & JAVASCRIPT',
		'JAVA & SPRING BOOT',
		'REST API INTEGRATION',
		'REUSABLE UI SYSTEMS',
		'TEAM LEADERSHIP'
	],
	experience: [
		{
			period: 'SEP 2025 — PRESENT',
			role: 'Front-End Developer – Module Lead',
			company: 'CAFS Infotech',
			summary: `Lead front-end delivery for CAFS Infotech's company HRMS product.
			Guide a front-end team of two developers through task allocation, code reviews
			and requirement handling. Define the React application structure and build UI
			features integrated with back-end REST APIs.`,
			tags: ['React', 'JavaScript', 'REST APIs', 'Team leadership']
		},
		{
			period: 'APR 2025 — SEP 2025',
			role: 'Front-End Developer Intern',
			company: 'CAFS Infotech',
			summary: `Started contributing to live project work within two months. From
			June 2025, took responsibility for front-end development under the guidance
			of the Team Lead, learning industry practices for clean code, requirements
			and team collaboration.`,
			tags: ['React', 'JavaScript', 'Live project', 'Collaboration']
		},
		{
			period: 'AUG 2021 — SEP 2024',
			role: 'Technical Associate 1',
			company: 'Delphi TVS',
			location: 'Tiruvallur',
			summary: `Worked in a manufacturing and production environment after campus
			placement while pursuing a part-time B.E. Built discipline, process
			orientation and quality awareness.`,
			tags: ['Manufacturing', 'Production', 'Quality']
		}
	],
	skills: [
		{
			category: 'FRONT-END',
			items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design']
		},
		{
			category: 'BACK-END',
			items: ['Java', 'Spring Boot', 'REST APIs']
		},
		{
			category: 'LANGUAGES & TOOLS',
			items: ['Python', 'Git', 'VS Code', 'Postman']
		},
		{
			category: 'ENGINEERING',
			items: [
				'Component-based architecture',
				'State management',
				'API integration',
				'Agile workflow'
			]
		}
	],
	education: [
		{
			qualification: 'B.E. Mechanical Engineering',
			institution: 'Pallavan College of Engineering, Kanchipuram',
			board: 'Anna University',
			completionYear: '2024',
			result: '78%'
		},
		{
			qualification: 'Diploma in Mechanical Engineering (DME)',
			institution: 'Bhaktavatsalam Polytechnic College, Kanchipuram',
			board: 'DOTE',
			completionYear: '2021',
			result: '95%'
		},
		{
			qualification: 'SSLC',
			institution: 'C.S.I Central Higher Secondary School, Arakkonam',
			board: 'State Board',
			completionYear: '2018',
			result: '89%'
		}
	],
	training: [
		{
			name: 'Java Full Stack Development with React',
			provider: 'Login 360 Institute',
			location: 'Velachery',
			period: 'OCT 2024 — MAR 2025',
			duration: '6 months'
		}
	]
};

export default personalData;
