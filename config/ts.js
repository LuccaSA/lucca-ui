'use strict';
module.exports = function(grunt, options){
	return {
		dist: {
			project: "tsconfig.json",
		},
		test: {
			project: "tsconfig.spec.json",
		},
	};
};
