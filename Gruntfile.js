module.exports = function(grunt) {

	// Loads the different modules used by this gruntfile
	// release
	grunt.loadNpmTasks('grunt-contrib-clean');
	grunt.loadNpmTasks('grunt-contrib-concat');
	grunt.loadNpmTasks('grunt-contrib-copy');
	grunt.loadNpmTasks('grunt-contrib-uglify');
	grunt.loadNpmTasks('grunt-sass');
	grunt.loadNpmTasks('grunt-angular-templates');

	// debug
	grunt.loadNpmTasks('grunt-concurrent');
	grunt.loadNpmTasks('grunt-contrib-connect');
	grunt.loadNpmTasks('grunt-contrib-jshint');
	grunt.loadNpmTasks('grunt-contrib-watch');
	grunt.loadNpmTasks('grunt-karma');

	grunt.registerMultiTask('ts', 'Compile TypeScript with tsc', function() {
		require('child_process').execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', this.data.project], { stdio: 'inherit' });
	});

	// load the configs of all tasks defined under /config
	var configs = {};
	require('fs').readdirSync('config').filter(function(file) { return /\.js$/.test(file); }).forEach(function(file) {
		configs[file.replace(/\.js$/, '')] = require('./config/' + file)(grunt);
	});
	grunt.initConfig(configs);

	// this task updates all distributions - launch it once before each release
	grunt.registerTask('dist', ["clean:dist", "ts:dist", "ngtemplates:dist", 'concat:standard', 'uglify:standard', 'sass:dist', "copy:tsdefinitions", "copy:demolibs"]);

	// use this tasks when you are developping
	grunt.registerTask('debug', ["dist", "sass:demo", "clean:tests", "ts:test", "connect:server", "concurrent:debug"]);
	// this updates the dists and tests it, creates karma coverage
	grunt.registerTask('test', ["dist", "clean:tests", "ts:test", 'karma:debug', 'karma:coverage', "jshint"]);

	// default task
	grunt.registerTask('default', ['debug']);


	// used for travis integration
	grunt.registerTask('travis-karma', ["ts:test", 'karma:travis']);
	grunt.registerTask('jenkins-karma', ["ts:test", "karma:coverage"]);
};
