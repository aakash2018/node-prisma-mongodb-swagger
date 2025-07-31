//custom error class

class APIError extends Error {
	constructor(message, statusCode) {
		super(message)
		this.statusCode = statusCode;
		this.name = 'APIError';//set the error type to api error
	}
};

const asyncHandler = (fn) => (req, res, next) => {
	Promise.resolve(fn(req, res, next)).catch(next)
}

const globalErrorhandler = (err, req, res, next) => {
	console.log(err.stack);// log the erro stack

	if (err instanceof APIError) {

		return res.status(err.statusCode).json({
			status: 'Error',
			message: err.message
		})
	} else if (err.name === 'validationError') {
		return res.status(400).json({
			status: 'Error',
			message: "Validation Error"
		})
	} else {
		return res.status(500).json({
			status: 'Error',
			message: "Unexpected Error Occured"
		})
	}
};

module.exports = { APIError, asyncHandler, globalErrorhandler };