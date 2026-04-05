"use server";

import nodemailer from "nodemailer";

export async function sendEmailAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const role = formData.get("user_type") as string;
  const message = formData.get("message") as string;
  const company = formData.get("company") as string;
  const category = formData.get("job_category") as string;
  const file = formData.get("attachment") as File;

  // 1. Create a more robust transporter configuration
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // Use SSL/TLS
    auth: {
      user: process.env.RECIPIENT_SEEKER, // Check this spelling
      pass: process.env.EMAIL_PASS_SEEKER, // MUST be a 16-character App Password
    },
  });

  // 2. Determine recipient
  const recipient = role === "seeker" ? process.env.RECIPIENT_SEEKER : process.env.RECIPIENT_RECRUITER;

  // 3. Handle Attachment
  const attachments = [];
  if (file && file.size > 0) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      attachments.push({
        filename: file.name,
        content: buffer,
      });
    } catch (err) {
      console.error("Attachment processing error:", err);
    }
  }

  try {
    // Verify connection before sending
    await transporter.verify();

    await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_USER}>`, // Gmail usually overrides 'from', but this format is best
      to: recipient,
      replyTo: email,
      subject: `TRS Lead: ${role === 'seeker' ? 'Candidate' : 'Recruiter'} - ${name}`,
      attachments,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333; max-width: 600px; border: 1px solid #eee; padding: 20px;">
          <h2 style="color: #a67c52; border-bottom: 2px solid #a67c52; padding-bottom: 10px;">New Lead Submission</h2>
          <p><strong>Role:</strong> ${role.toUpperCase()}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
          ${category ? `<p><strong>Category:</strong> ${category}</p>` : ""}
          <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 20px;">
            <strong>Message:</strong><br/>
            ${message.replace(/\n/g, '<br/>')}
          </div>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return { success: false, error: "Failed to send email" };
  }
}