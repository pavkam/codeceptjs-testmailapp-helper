exports.config = {
	tests: './inbox_test.js',
	helpers: {
		Testmail: {
			require: require.resolve('..'),
			namespace: 'demo',
			apiKey: 'fixture',
			sleepDelay: 0.001,
			tagLength: 12,
		},
	},
};
