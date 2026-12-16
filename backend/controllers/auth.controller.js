import { redis } from "../lib/redis.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
	const accesstoken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
	const refreshtoken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
	return { accesstoken, refreshtoken };
};

const storeRefreshToken = async (userId, refreshtoken) => {
	await redis.set(`refreshToken:${userId}`, refreshtoken, "EX", 7 * 24 * 60 * 60);
};

const cookieOptions = {
	httpOnly: true,
	secure: process.env.NODE_ENV === "production",
	sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

const setcookies = (res, accesstoken, refreshtoken) => {
	res.cookie("accesstoken", accesstoken, {
		...cookieOptions,
		maxAge: 15 * 60 * 1000,
	});

	res.cookie("refreshtoken", refreshtoken, {
		...cookieOptions,
		maxAge: 7 * 24 * 60 * 60 * 1000,
	});
};

export const signup = async (req, res) => {
	const { name, email, password } = req.body;
	try {
		const userExists = await User.findOne({ email });

		if (userExists) {
			return res.status(400).json({ message: "User already exists" });
		}
		const user = await User.create({ name, email, password });

		const { accesstoken, refreshtoken } = generateToken(user._id);
		await storeRefreshToken(user._id, refreshtoken);

		setcookies(res, accesstoken, refreshtoken);

		res.status(201).json({
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
			message: "User created successfully",
		});
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

export const login = async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email });

		if (user && (await user.comparePassword(password))) {
			const { accesstoken, refreshtoken } = generateToken(user._id);
			await storeRefreshToken(user._id, refreshtoken);

			setcookies(res, accesstoken, refreshtoken);

			res.status(200).json({
				user: {
					id: user._id,
					name: user.name,
					email: user.email,
					role: user.role,
				},
				message: "User logged in successfully",
			});
		} else {
			res.status(401).json({ message: "Invalid email or password" });
		}
	} catch (error) {
		res.status(500).json({ message: "Server error: " + error.message });
	}
};

export const logout = async (req, res) => {
	try {
		const refreshtoken = req.cookies.refreshtoken;
		if (refreshtoken) {
			const decoded = jwt.verify(refreshtoken, process.env.REFRESH_TOKEN_SECRET);
			await redis.del(`refreshToken:${decoded.userId}`);
		}

		res.clearCookie("accesstoken", cookieOptions);
		res.clearCookie("refreshtoken", cookieOptions);
		res.status(200).json({ message: "Logged out successfully" });
	} catch (error) {
		res.status(500).json({ message: "Server error: " + error.message });
	}
};

export const refreshToken = async (req, res) => {
	try {
		const refreshToken = req.cookies.refreshtoken;
		if (!refreshToken) {
			return res.status(401).json({ message: "No refresh token provided" });
		}

		const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
		const storedRefreshToken = await redis.get(`refreshToken:${decoded.userId}`);

		if (storedRefreshToken !== refreshToken) {
			return res.status(403).json({ message: "Invalid refresh token" });
		}

		const accesstoken = jwt.sign({ userId: decoded.userId }, process.env.ACCESS_TOKEN_SECRET, {
			expiresIn: "15m",
		});
		res.cookie("accesstoken", accesstoken, {
			...cookieOptions,
			maxAge: 15 * 60 * 1000,
		});

		res.status(200).json({ message: "Access token refreshed successfully" });
	} catch (error) {
		res.status(500).json({ message: "Server error: " + error.message });
	}
};

export const getProfile = async (req, res) => {
	try {
		res.status(200).json({ user: req.user });
	} catch (error) {
		res.status(500).json({ message: "Server error: " + error.message });
	}
};

export const updateProfile = async (req, res) => {
	try {
		const { name, phone, address } = req.body;
		const updatedUser = await User.findByIdAndUpdate(
			req.user._id,
			{ name, phone, address },
			{ returnDocument: "after" }
		).select("-password");
		res.status(200).json({ user: updatedUser });
	} catch (error) {
		res.status(500).json({ message: "Error updating profile", error: error.message });
	}
};
