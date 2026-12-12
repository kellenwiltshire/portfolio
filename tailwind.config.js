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
