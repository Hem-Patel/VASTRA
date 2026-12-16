import mongoose from "mongoose";
import dotenv from "dotenv";
import Coupon from "./models/coupon.model.js";

dotenv.config();

const coupons = [
	{ code: "WELCOME10", discountPercentage: 10, minAmount: 0, freeGift: false },
	{ code: "LABDROP15", discountPercentage: 15, minAmount: 1500, freeGift: false },
	{ code: "STREET20", discountPercentage: 20, minAmount: 3000, freeGift: false },
	{ code: "ARCHIVED25", discountPercentage: 25, minAmount: 5000, freeGift: false },
	{ code: "VIP30", discountPercentage: 30, minAmount: 7500, freeGift: false },
	{ code: "FLASH40", discountPercentage: 40, minAmount: 12000, freeGift: false },
	{ code: "FREEGIFT10K", discountPercentage: 5, minAmount: 10000, freeGift: true },
];

const seedCoupons = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);

		// Drop the old unique index on userId so multiple global coupons can share userId: null
		try {
			await Coupon.collection.dropIndex("userId_1");
			console.log("Dropped old unique userId_1 index...");
		} catch {
			// Index already removed, safe to continue
		}

		const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

		for (const c of coupons) {
			await Coupon.findOneAndUpdate(
				{ code: c.code },
				{ ...c, expirationDate: nextYear, isActive: true, userId: null },
				{ upsert: true, returnDocument: "after" }
			);
		}

		console.log("Successfully seeded all 7 coupons!");
		process.exit(0);
	} catch (error) {
		console.error("Error seeding coupons:", error);
		process.exit(1);
	}
};

seedCoupons();
