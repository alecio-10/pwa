module.exports = {
	globDirectory: './',
	globPatterns: [
		'**/*.{html,js,css,png,ico,json}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};
