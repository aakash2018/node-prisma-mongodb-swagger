const cors = require('cors');

const configureCors = () => {
	return cors({
		origin: (origin, callback) => {
			const allowedOrigins = [
				'http://localhost:5173',
				'http://localhost:3000',
				'https://yourcustomerDomain.com',
			]

			if (!origin || allowedOrigins.indexOf(origin) !== -1) {
				callback(null, true); //giving permission so that req  can be allowed
			} else {
				callback(new Error('Not alowed by cors'));
			}
		},
		methods: ['GET', 'POST', 'DELETE', 'PUT'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Accept-Version'],
		exposedHeaders: ['x-Total-Count', 'Content-Range'],
		credentials: true, //enable support for cookies
		preflightContinue: false,
		maxAge: 600, //cache pre flight responses for 10 mins (600 seconds) -> avoid sending options multiple times
		optionsSuccessStatus: 204,
	})
};
module.exports = { configureCors };
