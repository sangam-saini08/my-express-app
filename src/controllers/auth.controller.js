import { registerUser, loginUser } from "../services/auth.service.js";
import { ApiResponse } from "../utils/apiResponse.js";

export const register = async (req, res) => {
	const user = await registerUser(req.body);
	res.status(201).json(
		new ApiResponse({
			message: "User registered successfully",
			data: { user },
		}),
	);
};

export const login = async (req, res) => {
	const { token, user } = await loginUser(req.body);

	res.cookie("token", token, {
		httpOnly: true,
		sameSite: "strict",
		secure: process.env.NODE_ENV === "production",
	});

	res.json(
		new ApiResponse({
			message: "Login successful",
			data: { token, user },
		}),
	);
};

export const profile = async (req, res) => {
	res.json(
		new ApiResponse({
			data: { user: req.user },
		}),
	);
};
