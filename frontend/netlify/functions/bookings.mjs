import nodemailer from "nodemailer";

const meetingTypes = new Set([
  "Project discussion",
  "Technical consultation",
  "Career conversation",
]);

let transporter;

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getTransporter() {
  const user = process.env.EMAIL_USER;
  const password = process.env.EMAIL_APP_PASSWORD?.replaceAll(" ", "");

  if (!user || !password) {
    throw new Error("Email delivery is not configured.");
  }

  transporter ||= nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 465,
    secure: (Number(process.env.EMAIL_PORT) || 465) === 465,
    auth: { user, pass: password },
  });

  return transporter;
}

function validateBooking(value) {
  if (!value || typeof value !== "object") return "Please provide the booking details.";

  const requiredStrings = ["name", "email", "meetingType", "preferredDate", "timezone", "message"];
  if (requiredStrings.some((field) => typeof value[field] !== "string")) {
    return "Please complete all required fields.";
  }

  const name = value.name.trim();
  const email = value.email.trim();
  const timezone = value.timezone.trim();
  const message = value.message.trim();
  const preferredDate = new Date(value.preferredDate);

  if (name.length < 2 || name.length > 80) return "Please provide a name between 2 and 80 characters.";
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please provide a valid email address.";
  if (!meetingTypes.has(value.meetingType)) return "Please choose a valid conversation type.";
  if (Number.isNaN(preferredDate.getTime()) || preferredDate <= new Date()) return "Please choose a future date.";
  if (timezone.length < 2 || timezone.length > 80) return "Please provide a valid timezone.";
  if (message.length < 20 || message.length > 2000) return "Please enter a message between 20 and 2000 characters.";

  const company = typeof value.company === "string" ? value.company.trim() : "";
  const budget = typeof value.budget === "string" ? value.budget.trim() : "";
  if (company.length > 120 || budget.length > 60) return "Please review the company and budget fields.";

  return { name, email, company, meetingType: value.meetingType, budget, preferredDate, timezone, message };
}

function renderEmail(booking, preferredDate) {
  const safeName = escapeHtml(booking.name);
  return `
    <div style="margin:0;background:#eef2f5;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#0b1e33">
      <table role="presentation" style="width:100%;max-width:640px;margin:0 auto;border-collapse:separate;border-spacing:0;background:#ffffff;border:1px solid #d8e0e7;border-radius:20px;overflow:hidden">
        <tr>
          <td style="background:#0b1e33;padding:28px 32px 30px;border-bottom:4px solid #8cc8ff;color:#ffffff">
            <div style="margin-bottom:22px;font-family:Georgia,serif;font-size:24px;font-style:italic;letter-spacing:-0.5px;color:#ffffff">Ahmed Fayyaz</div>
            <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#8cc8ff">New portfolio enquiry</div>
            <h1 style="margin:10px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;line-height:1.25;color:#ffffff">${escapeHtml(booking.meetingType)}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px 32px">
            <p style="margin:0 0 20px;color:#526579;font-size:14px;line-height:1.6">Someone reached out through your portfolio. Here are the details:</p>
            <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55">
              <tr><td style="width:150px;padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Name</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef;font-weight:700;color:#0b1e33">${safeName}</td></tr>
              <tr><td style="padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Email</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef"><a href="mailto:${escapeHtml(booking.email)}" style="color:#2d69a7;text-decoration:underline">${escapeHtml(booking.email)}</a></td></tr>
              <tr><td style="padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Company</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef;color:#0b1e33">${escapeHtml(booking.company || "Not provided")}</td></tr>
              <tr><td style="padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Preferred date</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef;color:#0b1e33">${escapeHtml(preferredDate)}</td></tr>
              <tr><td style="padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Timezone</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef;color:#0b1e33">${escapeHtml(booking.timezone)}</td></tr>
              <tr><td style="padding:9px 12px 9px 0;color:#637080">Budget</td><td style="padding:9px 0;color:#0b1e33">${escapeHtml(booking.budget || "Not provided")}</td></tr>
            </table>
            <div style="margin-top:26px;border-left:3px solid #2d69a7;border-radius:0 12px 12px 0;background:#eef2f5;padding:18px 20px">
              <div style="margin-bottom:9px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#2d69a7">Message</div>
              <p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.75;color:#0b1e33">${escapeHtml(booking.message)}</p>
            </div>
            <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#637080">Reply to this email to get back to ${safeName}.</p>
          </td>
        </tr>
      </table>
      <p style="margin:18px auto 0;text-align:center;font-size:11px;letter-spacing:0.5px;color:#718091">AHMED FAYYAZ&nbsp; · &nbsp;PORTFOLIO CONTACT</p>
    </div>`;
}

export default async (request) => {
  if (request.method !== "POST") {
    return Response.json({ message: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ message: "Please submit valid booking details." }, { status: 400 });
  }

  const booking = validateBooking(input);
  if (typeof booking === "string") {
    return Response.json({ message: booking }, { status: 400 });
  }

  const dateText = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" }).format(booking.preferredDate);
  const safeName = booking.name.replace(/[\r\n]+/g, " ");
  const text = [
    `New portfolio enquiry from ${safeName}`,
    "",
    `Email: ${booking.email}`,
    `Company: ${booking.company || "Not provided"}`,
    `Conversation: ${booking.meetingType}`,
    `Preferred date: ${dateText}`,
    `Timezone: ${booking.timezone}`,
    `Budget: ${booking.budget || "Not provided"}`,
    "",
    "Message:",
    booking.message,
  ].join("\n");

  try {
    const user = process.env.EMAIL_USER;
    const recipient = process.env.CONTACT_TO_EMAIL || user;
    if (!recipient) throw new Error("CONTACT_TO_EMAIL or EMAIL_USER is not configured.");

    await getTransporter().sendMail({
      from: `"Ahmed Fayyaz Portfolio" <${user}>`,
      to: recipient,
      replyTo: { name: safeName, address: booking.email },
      subject: `[Portfolio] ${booking.meetingType} from ${safeName}`,
      text,
      html: renderEmail(booking, dateText),
    });

    return Response.json({ message: "Thanks — your request was sent successfully." }, { status: 201 });
  } catch (error) {
    console.error("Booking email failed:", error);
    return Response.json(
      { message: "Email delivery is temporarily unavailable. Please contact me directly at ahmedfayyaz7891@gmail.com." },
      { status: 503 },
    );
  }
};
