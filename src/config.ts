import type {
	ExpressiveCodeConfig,
	GiscusConfig,
	GoatCounterConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Hong's Dev.",
	subtitle: "Tech Blog by Hong",
	lang: "ko", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 210, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: false,
		src: "/images/demo-banner.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		{
			src: "/favicon/favicon-light.ico", // Path of the favicon, relative to the /public directory
			theme: "light", // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
			sizes: "32x32", // (Optional) Size of the favicon, set only if you have favicons of different sizes
		},
		{
			src: "/favicon/favicon-light.ico", // Path of the favicon, relative to the /public directory
			theme: "dark", // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
			sizes: "32x32", // (Optional) Size of the favicon, set only if you have favicons of different sizes
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		{
			name: "Introduction",
			url: "/about/",
		},
		{
			name: "AI",
			categories: [
				{
					name: "Machine Learning",
					links: [
						{
							name: "Deep Learning",
							url: "/archive/?category=MachineL",
						},
						{
							name: "Paper Review",
							url: "/archive/?category=Paper",
						},
					],
				},
			],
		},
		{
			name: "Backend",
			categories: [
				{
					name: "Language",
					links: [
						{
							name: "Python",
							url: "/archive/?category=Python",
						},
					],
				},
				{
					name: "Framework",
					links: [
						{
							name: "FastAPI",
							url: "/archive/?category=MLOps",
						},
					],
				},
			],
		},
		{
			name: "Infra",
			categories: [
				{
					name: "DevOps",
					links: [
						{
							name: "GitHub",
							url: "/archive/?category=Github",
						},
						{
							name: "Docker",
							url: "/archive/?category=Docker",
						},
						{
							name: "Terraform",
							url: "/archive/?category=Terraform",
						},
						{
							name: "Airflow",
							url: "/archive/?category=Airflow",
						},
					],
				},
			],
		},
		{
			name: "GitHub",
			url: "https://github.com/pxxguin", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.jpeg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "pxxguin",
	bio: "I want to tell the story hidden behind data.",
	links: [
		{
			name: "GitHub",
			icon: "skill-icons:github-dark",
			url: "https://github.com/pxxguin",
		},
		{
			name: "LinkedIn",
			icon: "logos:linkedin-icon",
			url: "https://www.linkedin.com/in/hongseojang/",
		},
		{
			name: "Mail",
			icon: "skill-icons:gmail-light",
			url: "mailto:janghongseo@naver.com",
		},
		{
			name: "Quiz",
			icon: "streamline-ultimate-color:card-game-heart",
			url: "https://pxxguin.github.io/quiz-app/",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};

export const goatCounterConfig: GoatCounterConfig = {
	enable: true,
	endpoint: "https://pxxguin.goatcounter.com/count",
};

export const giscusConfig: GiscusConfig = {
	enable: true,
	repo: "pxxguin/pxxguin.github.io",
	repoId: "R_kgDOQX18yg",
	category: "Announcements",
	categoryId: "DIC_kwDOQX18ys4C0B9O",
	mapping: "pathname",
	reactionsEnabled: "1",
	emitMetadata: "0",
	inputPosition: "bottom",
	lang: "ko",
	loading: "lazy",
};
