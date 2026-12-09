import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import ApiRoundedIcon from '@mui/icons-material/ApiRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import CoffeeRoundedIcon from '@mui/icons-material/CoffeeRounded';
import CssIcon from '@mui/icons-material/Css';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import HtmlIcon from '@mui/icons-material/Html';
import HttpRoundedIcon from '@mui/icons-material/HttpRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import JavascriptIcon from '@mui/icons-material/Javascript';
import LoopRoundedIcon from '@mui/icons-material/LoopRounded';
import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';

export const skillIcons = {
	'React.js': HubRoundedIcon,
	'JavaScript (ES6+)': JavascriptIcon,
	HTML5: HtmlIcon,
	CSS3: CssIcon,
	'Responsive Design': DevicesRoundedIcon,
	Java: CoffeeRoundedIcon,
	'Spring Boot': SettingsSuggestRoundedIcon,
	'REST APIs': ApiRoundedIcon,
	Python: TerminalRoundedIcon,
	Git: AccountTreeRoundedIcon,
	'VS Code': CodeRoundedIcon,
	Postman: HttpRoundedIcon,
	'Component-based architecture': AccountTreeRoundedIcon,
	'State management': TuneRoundedIcon,
	'API integration': HubRoundedIcon,
	'Agile workflow': LoopRoundedIcon
};

export const skillColors = {
	'React.js': '#61DAFB',
	'JavaScript (ES6+)': '#D6B500',
	HTML5: '#E34F26',
	CSS3: '#1572B6',
	'Responsive Design': '#7C5CE7',
	Java: '#ED8B00',
	'Spring Boot': '#6DB33F',
	'REST APIs': '#8B5CF6',
	Python: '#3776AB',
	Git: '#F05032',
	'VS Code': '#007ACC',
	Postman: '#FF6C37',
	'Component-based architecture': '#14B8A6',
	'State management': '#D9467A',
	'API integration': '#8B5CF6',
	'Agile workflow': '#D97706'
};

export const featuredSkills = [
	{
		name: 'React.js',
		detail: 'Reusable interfaces and component-driven UI.',
		color: skillColors['React.js']
	},
	{
		name: 'JavaScript',
		key: 'JavaScript (ES6+)',
		detail: 'Modern application logic and interactions.',
		color: skillColors['JavaScript (ES6+)']
	},
	{
		name: 'HTML5',
		detail: 'Semantic structure for accessible pages.',
		color: skillColors.HTML5
	},
	{
		name: 'CSS3',
		detail: 'Responsive layouts and visual styling.',
		color: skillColors.CSS3
	},
	{
		name: 'Java',
		detail: 'Object-oriented full-stack foundations.',
		color: skillColors.Java
	},
	{
		name: 'Spring Boot',
		detail: 'Java services and REST API foundations.',
		color: skillColors['Spring Boot']
	},
	{
		name: 'REST APIs',
		detail: 'Connecting front ends to back-end services.',
		color: skillColors['REST APIs']
	}
];
