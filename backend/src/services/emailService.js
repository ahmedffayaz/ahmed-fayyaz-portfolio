import nodemailer from "nodemailer";

let transporter;

function createTransporter() {
  const user = process.env.EMAIL_USER;
  const password = process.env.EMAIL_APP_PASSWORD?.replaceAll(" ", "");

  if (!user || !password) {
    const error = new Error("Email delivery is not configured.");
    error.code = "EMAIL_NOT_CONFIGURED";
    throw error;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 465,
    secure: (Number(process.env.EMAIL_PORT) || 465) === 465,
    auth: { user, pass: password },
  });
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendBookingNotification(booking) {
  transporter ||= createTransporter();

  const recipient = process.env.CONTACT_TO_EMAIL || process.env.EMAIL_USER;
  const safeName = booking.name.replace(/[\r\n]+/g, " ");
  const preferredDate = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeZone: "UTC",
  }).format(booking.preferredDate);

  const text = [
    `New portfolio enquiry from ${booking.name}`,
    "",
    `Email: ${booking.email}`,
    `Company: ${booking.company || "Not provided"}`,
    `Conversation: ${booking.meetingType}`,
    `Preferred date: ${preferredDate}`,
    `Timezone: ${booking.timezone}`,
    `Budget: ${booking.budget || "Not provided"}`,
    "",
    "Message:",
    booking.message,
  ].join("\n");

  await transporter.sendMail({
    from: `"Ahmed Fayyaz Portfolio" <${process.env.EMAIL_USER}>`,
    to: recipient,
    replyTo: { name: safeName, address: booking.email },
    subject: `[Portfolio] ${booking.meetingType} from ${safeName}`,
    text,
    html: `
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
                <tr><td style="width:150px;padding:9px 12px 9px 0;border-bottom:1px solid #e5ebef;color:#637080">Name</td><td style="padding:9px 0;border-bottom:1px solid #e5ebef;font-weight:700;color:#0b1e33">${escapeHtml(booking.name)}</td></tr>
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
              <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#637080">Reply to this email to get back to ${escapeHtml(booking.name)}.</p>
            </td>
          </tr>
        </table>
        <p style="margin:18px auto 0;text-align:center;font-size:11px;letter-spacing:0.5px;color:#718091">AHMED FAYYAZ&nbsp; · &nbsp;PORTFOLIO CONTACT</p>
      </div>
    `,
  });
}
