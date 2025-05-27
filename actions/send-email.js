"use server";

import { Resend } from "resend";

export async function sendEmail({ to, subject, react }) {
  const resend = new Resend(process.env.RESEND_API_KEY || "");

  try {
    const data = await resend.emails.send({
      from: "Finance App <onboarding@resend.dev>",
      to,
      subject,
      react,
    });

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error };
  }
}
    

// chatGPT

// await resend.emails.send({
//   from: 'YourApp <noreply@yourapp.com>',
//   to: user.email,
//   subject: 'Your Monthly Budget Summary',
//   react: EmailTemplate({
//     userName: user.name,
//     type: "monthly-report",
//     data: {
//       budgetAmount: budget.amount,
//       accountBalance: user.accounts?.[0]?.balance ?? 0, // or loop if multiple
//     }
//   })
// });