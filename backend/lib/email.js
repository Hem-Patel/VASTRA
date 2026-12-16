import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: process.env.EMAIL_USER,
		pass: process.env.EMAIL_PASS,
	},
});

export const sendOrderConfirmationEmail = async ({ toEmail, userName, orderId, products, totalAmount }) => {
	if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
		console.log("Email credentials not set in .env — skipping order email.");
		return;
	}

	const itemsHtml = products
		.map(
			(item) => `
			<tr>
				<td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; font-size: 14px; color: #141413;">
					<strong>${item.name || "Vastra Item"}</strong> × ${item.quantity}
				</td>
				<td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; font-size: 14px; color: #141413; text-align: right;">
					₹${(item.price * item.quantity).toFixed(2)}
				</td>
			</tr>`
		)
		.join("");

	const html = `
		<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #FAF9F6; border: 1px solid #141413; border-radius: 6px; overflow: hidden;">
			<div style="background: #141413; color: #F7F5F0; padding: 20px 24px;">
				<h2 style="margin: 0; letter-spacing: 2px; font-size: 18px;">Vastra // ORDER CONFIRMED</h2>
			</div>
			<div style="padding: 24px;">
				<p style="font-size: 15px; color: #141413;">Hi <strong>${userName || "Customer"}</strong>,</p>
				<p style="font-size: 14px; color: #444;">Thank you for shopping with Vastra! Your order <strong>#VL-${orderId
					.toString()
					.slice(-6)
					.toUpperCase()}</strong> has been confirmed and is being prepared for dispatch.</p>
				
				<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
					<thead>
						<tr>
							<th style="text-align: left; border-bottom: 2px solid #141413; padding-bottom: 8px; font-size: 12px; text-transform: uppercase;">Item</th>
							<th style="text-align: right; border-bottom: 2px solid #141413; padding-bottom: 8px; font-size: 12px; text-transform: uppercase;">Amount</th>
						</tr>
					</thead>
					<tbody>
						${itemsHtml}
					</tbody>
				</table>

				<div style="text-align: right; font-size: 16px; font-weight: bold; color: #141413; margin-top: 12px;">
					Total Paid: <span style="color: #D9431F;">₹${totalAmount.toFixed(2)}</span>
				</div>

				<p style="font-size: 12px; color: #666; margin-top: 24px; border-top: 1px solid #ddd; padding-top: 12px;">
					Estimated Delivery: 3–5 Business Days • Track your order anytime in your Vastra Profile.
				</p>
			</div>
		</div>
	`;

	try {
		await transporter.sendMail({
			from: `"Vastra Store" <${process.env.EMAIL_USER}>`,
			to: toEmail,
			subject: `Order Confirmed (#VL-${orderId.toString().slice(-6).toUpperCase()}) — Vastra`,
			html,
		});
		console.log(`Order confirmation email sent to ${toEmail}`);
	} catch (error) {
		console.error("Failed to send order email:", error.message);
	}
};
