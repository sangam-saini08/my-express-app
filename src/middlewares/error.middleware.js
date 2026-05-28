import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";

export const errorHandler = (err, req, res, next) => {
	const statusCode = err instanceof ApiError ? err.statusCode : 500;
	const message = err.message || "Internal server error";
	const errors = err instanceof ApiError ? err.errors : null;

	const response = new ApiResponse({
		success: false,
		message,
		errors,
	});

	if (process.env.NODE_ENV !== "production" && statusCode === 500) {
		response.errors = response.errors || err.stack;
	}

	res.status(statusCode).json(response);
};
