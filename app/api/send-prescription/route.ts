import { transporter } from "@/lib/mailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { pdfBase64, fileName, email } = await req.json();

    const pdfBuffer = Buffer.from(pdfBase64, "base64");

    await transporter.sendMail({
      from: `"Doctor Portal" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Your Prescription`,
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
                <p style="margin:4px 0 0; font-size:13px;">
                  Prescription Information
                </p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:24px; color:#333333;">
                <p style="font-size:14px;">
                  Dear Patient,
                </p>

                <p style="font-size:14px;">
                  Your prescription from the recent consultation has been issued.
                </p>

                <p style="font-size:14px;">
                  Please follow the prescribed medicines and instructions exactly as advised by your doctor.
                  Do not discontinue or modify medication without medical guidance.
                </p>

                <p style="font-size:13px; margin-top:20px;">
                  <strong>Important Notice:</strong><br />
                  This prescription is intended solely for your personal medical use.
                  Sharing or misuse may be harmful.
                </p>

                <p style="font-size:13px;">
                  If you experience any adverse effects or have questions,
                  please contact your doctor or healthcare provider immediately.
                </p>

                <p style="font-size:13px;">
                  We wish you a speedy recovery and good health.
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
                This is an automated message. Please do not reply.<br />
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
