// moment only ships module typings (`export = moment`); the sources use it as a global.
import _moment = require("moment");

declare global {
	const moment: typeof _moment;
	namespace moment {
		type Moment = _moment.Moment;
		type MomentStatic = typeof _moment;
	}
}
