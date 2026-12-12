module.exports = {
	future: {
		removeDeprecatedGapUtilities: true,
	},
	mode: 'jit',
	purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], // remove unused styles in production
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				lightowl: {
					background: '#FBFBFB',
					foreground: '#403f53',
					surface: '#F0F0F0',
					border: '#d9d9d9',
					accent: '#2AA298',
					purple: '#994cc3',
					selection: '#d3e8f8',
				},
				nightowl: {
					background: '#011627',
					foreground: '#d6deeb',
					blue: '#82aaff',
					cyan: '#7fdbca',
					purple: '#c792ea',
					green: '#addb67',
					selection: '#5f7e97',
				},
			},
			fontFamily: {
				ubuntu: 'Ubuntu',
			},
		},
	},
	variants: {
		extend: {},
	},
	plugins: [],
};
