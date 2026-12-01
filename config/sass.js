'use strict';

module.exports = function(grunt, options){
	return {
		options:{
			implementation: require('sass'),
			style: 'compressed',
			loadPaths: [
				'.',
				'scss/themes/sample'
			],
		},
		dist:{
			files: [
				{
					"dist/lucca-ui.global.min.css": "scss/lucca-ui.global.scss"
				}
			]
		},
		demo:{
			options: {
				style: "expanded",
			},
			files: [
				{
					"demo/demo.min.css": "demo/demo.scss"
				}
			]
		}
	};
};
