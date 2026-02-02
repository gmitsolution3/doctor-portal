import { transporter } from "@/lib/mailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { pdfBase64, fileName, email, data } = await req.json();

    const pdfBuffer = Buffer.from(pdfBase64, "base64");

    const appointment = data.appointmentId;

    const formattedDate = new Date(
      appointment.date,
    ).toLocaleDateString();
    const createdAt = new Date(data.createdAt).toLocaleString();

    await transporter.sendMail({
      from: `"Doctor Portal" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Payment Receipt - ${data.trxID}`,
      html: `
<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; background-color:#f6f9fc; font-family:Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden;">

            <!-- Header -->
            <tr>
              <td style="background:#005954; padding:20px; text-align:center; color:#ffffff;">
                <h2 style="margin:0;">Doctor Portal</h2>
                <p style="margin:4px 0 0; font-size:13px;">Payment Receipt</p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:24px; color:#333333;">
                <p style="font-size:14px;">
                  Hello <strong>${appointment.patientName}</strong>,
                </p>

                <p style="font-size:14px;">
                  We have successfully received your payment.  
                  Please find your official receipt attached with this email.
                </p>

                <!-- Summary Box -->
                <table width="100%" cellpadding="8" cellspacing="0" style="background:#f1f5f9; border-radius:6px; margin:16px 0;">
                  <tr>
                    <td><strong>Status</strong></td>
                    <td align="right" style="color:#16a34a;"><strong>${data.status}</strong></td>
                  </tr>
                  <tr>
                    <td>Amount Paid</td>
                    <td align="right"><strong>৳ ${data.amount}</strong></td>
                  </tr>
                  <tr>
                    <td>Transaction ID</td>
                    <td align="right">${data.trxID}</td>
                  </tr>
                  <tr>
                    <td>Payment Date</td>
                    <td align="right">${createdAt}</td>
                  </tr>
                </table>

                <!-- Appointment Details -->
                <h4 style="margin:20px 0 8px;">Appointment Details</h4>
                <table width="100%" cellpadding="6" cellspacing="0" style="font-size:13px;">
                  <tr>
                    <td>Date</td>
                    <td align="right">${formattedDate}</td>
                  </tr>
                  <tr>
                    <td>Time</td>
                    <td align="right">${appointment.startTime} - ${appointment.endTime}</td>
                  </tr>
                  <tr>
                    <td>Meeting</td>
                    <td align="right">
                      <a
                        href="${appointment.meeting.meetLink}"
                        target="_blank"
                        style="color:#005954; text-decoration:none; font-weight:bold;"
                      >
                        Join Google Meet
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td>Type</td>
                    <td align="right">${appointment.type}</td>
                  </tr>
                </table>

                <p style="font-size:13px; margin-top:20px;">
                  If you have any questions regarding this payment, feel free to contact our support team.
                </p>

                <p style="font-size:13px;">
                  Thank you for choosing our service.
                </p>

                <p style="font-size:13px;">
                  Regards,<br />
                  <strong>Doctor Portal Team</strong>
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background:#f8fafc; padding:16px; text-align:center; font-size:11px; color:#6b7280;">
                This is an automated email. Please do not reply.<br />
                © ${new Date().getFullYear()} Doctor Portal
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
      `,
      attachments: [
        {
          filename: fileName || "receipt.pdf",
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
