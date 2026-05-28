import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";
import { ApiError } from "../utils/apiError.js";

export const registerUser = async ({ username, email, password }) => {
	if (!username || !email || !password) {
		throw ApiError.badRequest("Username, email, and password are required");
	}

	const existingUser = await User.findOne({
		$or: [{ email }, { username: username.toLowerCase() }],
	});
	if (existingUser) {
		throw ApiError.badRequest("Username or email already exists");
	}

	const hashedPassword = await bcrypt.hash(password, 10);
	const user = await User.create({
		username: username.toLowerCase(),
		email,
		password: hashedPassword,
	});

	return { id: user._id, username: user.username, email: user.email };
};

export const loginUser = async ({ email, password }) => {
	if (!email || !password) {
		throw ApiError.badRequest("Email and password are required");
	}

	const user = await User.findOne({ email });
	if (!user) {
		throw ApiError.unauthorized("Invalid credentials");
	}

	const isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) {
		throw ApiError.unauthorized("Invalid credentials");
	}

	const token = generateToken({
		id: user._id,
		email: user.email,
		username: user.username,
	});
	return {
		token,
		user: { id: user._id, username: user.username, email: user.email },
	};
};
