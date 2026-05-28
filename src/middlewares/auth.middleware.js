import { verifyToken } from "../utils/jwt.js";
import { ApiError } from "../utils/apiError.js";

export const authenticate = (req, res, next) => {
	const authHeader = req.headers.authorization;
	let token = authHeader && authHeader.split(" ")[1];

	if (!token && req.cookies) {
		token = req.cookies.token;
	}

	if (!token) {
		return next(ApiError.unauthorized("Missing token"));
	}

	try {
		req.user = verifyToken(token);
		next();
	} catch (error) {
		next(ApiError.unauthorized("Invalid token"));
	}
};
