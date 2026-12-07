import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

interface InquiryPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  company: string
  staffCount: string
  message: string
  marketing: boolean
  outsourcingInterest: boolean
}

function buildInquiryEmailHtml(data: InquiryPayload, referenceId: string, submittedAt: string): string {
  const fullName = escapeHtml(`${data.firstName} ${data.lastName}`.trim())
  const email = escapeHtml(data.email)
  const phone = escapeHtml(data.phone)
  const location = escapeHtml(data.location)
  const company = escapeHtml(data.company)
  const staffCount = escapeHtml(data.staffCount)
  const messageHtml = data.message ? escapeHtml(data.message).replace(/\r?\n/g, "<br />") : ""

  const pill = (enabled: boolean) =>
    enabled
      ? `<span style="display:inline-block;background:#e6f9ff;color:#0a2642;border:1px solid #00c2ff;padding:3px 10px;border-radius:3px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Yes</span>`
      : `<span style="display:inline-block;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;padding:3px 10px;border-radius:3px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">No</span>`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Staffing Inquiry — Signature Outsourcing</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f8fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0a2642;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f8fb;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#ffffff;border:1px solid #dbe5ef;border-radius:6px;overflow:hidden;box-shadow:0 8px 28px rgba(6,21,38,0.08);">
          <!-- Top Brand Accent Bar -->
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#00c2ff 0%,#00a8e6 60%,#ff0099 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="background-color:#061526;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#00c2ff;margin-bottom:6px;">
                      Signature Outsourcing • New Client Inquiry
                    </div>
                    <h1 style="margin:0;font-size:24px;line-height:1.2;font-weight:700;color:#ffffff;letter-spacing:0.01em;">
                      Staffing Consultation Request
                    </h1>
                  </td>
                  <td align="right" valign="top" style="padding-left:16px;">
                    <div style="display:inline-block;background-color:rgba(0,194,255,0.14);border:1px solid rgba(0,194,255,0.4);border-radius:4px;padding:6px 10px;text-align:right;">
                      <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#94a3b8;">Reference</div>
                      <div style="font-size:12px;font-weight:700;color:#00c2ff;font-family:monospace;">${escapeHtml(referenceId)}</div>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Summary Banner -->
          <tr>
            <td style="background-color:#e6f9ff;border-bottom:1px solid #bae6fd;padding:14px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:13px;color:#0a2642;">
                    <strong>${fullName}</strong> from <strong>${company}</strong> requested information about hiring <strong>${staffCount}</strong>.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding:28px 32px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#00a8e6;margin-bottom:12px;">
                01 &mdash; Contact &amp; Company Details
              </div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:4px;overflow:hidden;margin-bottom:24px;">
                <tr>
                  <td style="width:36%;padding:11px 14px;background-color:#f8fbfd;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Full Name</td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:600;color:#0a2642;">${fullName}</td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;background-color:#f8fbfd;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Company</td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:600;color:#0a2642;">${company}</td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;background-color:#f8fbfd;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Work Email</td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;">
                    <a href="mailto:${email}" style="color:#0088cc;text-decoration:none;font-weight:600;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;background-color:#f8fbfd;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Phone Number</td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0a2642;">
                    <a href="tel:${phone}" style="color:#0a2642;text-decoration:none;">${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;background-color:#f8fbfd;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Location / Time Zone</td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0a2642;">${location}</td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;background-color:#f8fbfd;font-size:12px;font-weight:700;color:#52647a;text-transform:uppercase;letter-spacing:0.06em;">Team Size Needed</td>
                  <td style="padding:11px 14px;font-size:14px;font-weight:700;color:#0a2642;">${staffCount}</td>
                </tr>
              </table>

              ${
                messageHtml
                  ? `<div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#00a8e6;margin-bottom:10px;">
                02 &mdash; Role &amp; Project Requirements
              </div>
              <div style="background-color:#f8fbfd;border:1px solid #e2e8f0;border-left:4px solid #ff0099;border-radius:4px;padding:16px 18px;font-size:14px;line-height:1.65;color:#1e293b;margin-bottom:24px;">
                ${messageHtml}
              </div>`
                  : ""
              }

              <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#00a8e6;margin-bottom:10px;">
                ${messageHtml ? "03" : "02"} &mdash; Communication Preferences
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fbfd;border:1px solid #e2e8f0;border-radius:4px;padding:14px 16px;margin-bottom:26px;">
                <tr>
                  <td style="padding:4px 0;font-size:13px;color:#334155;">Requested outsourcing consultation follow-up</td>
                  <td align="right" style="padding:4px 0;">${pill(data.outsourcingInterest)}</td>
                </tr>
                <tr>
                  <td style="padding:4px 0;font-size:13px;color:#334155;">Opted in to marketing communications</td>
                  <td align="right" style="padding:4px 0;">${pill(data.marketing)}</td>
                </tr>
              </table>

              <!-- Primary Action -->
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background-color:#061526;border-radius:4px;">
                    <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Your Signature Outsourcing Inquiry (${referenceId})`)}" style="display:inline-block;padding:12px 22px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;text-decoration:none;">
                      Reply to ${escapeHtml(data.firstName)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#061526;padding:18px 32px;border-top:1px solid #1e293b;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:11px;color:#94a3b8;line-height:1.5;">
                    <strong style="color:#ffffff;">Signature Outsourcing</strong> &bull; A Division of Evotech, Inc.<br />
                    9th Floor Park Centrale Tower, Cebu I.T. Park, Cebu City, Philippines
                  </td>
                  <td align="right" valign="top" style="font-size:11px;color:#94a3b8;white-space:nowrap;">
                    Submitted:<br />${escapeHtml(submittedAt)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildInquiryEmailText(data: InquiryPayload, referenceId: string, submittedAt: string): string {
  return [
    `SIGNATURE OUTSOURCING — NEW STAFFING INQUIRY`,
    `Reference: ${referenceId}`,
    `Submitted: ${submittedAt}`,
    ``,
    `CONTACT & COMPANY DETAILS`,
    `-------------------------`,
    `Name:       ${data.firstName} ${data.lastName}`,
    `Company:    ${data.company}`,
    `Email:      ${data.email}`,
    `Phone:      ${data.phone}`,
    `Location:   ${data.location}`,
    `Team Size:  ${data.staffCount}`,
    ``,
    ...(data.message ? [`ROLE REQUIREMENTS`, `-----------------`, data.message, ``] : []),
    `COMMUNICATION PREFERENCES`,
    `-------------------------`,
    `Outsourcing follow-up: ${data.outsourcingInterest ? "Yes" : "No"}`,
    `Marketing opt-in:      ${data.marketing ? "Yes" : "No"}`,
  ].join("\n")
}

export async function POST(request: NextRequest) {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  }

  try {
    let body: Partial<InquiryPayload>
    try {
      body = (await request.json()) as Partial<InquiryPayload>
    } catch {
      return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400, headers })
    }

    const firstName = String(body.firstName ?? "").trim()
    const lastName = String(body.lastName ?? "").trim()
    const email = String(body.email ?? "").trim()
    const phone = String(body.phone ?? "").trim()
    const location = String(body.location ?? "").trim()
    const company = String(body.company ?? "").trim()
    const staffCount = String(body.staffCount ?? "").trim()
    const message = String(body.message ?? "").trim()
    const marketing = Boolean(body.marketing)
    const outsourcingInterest = Boolean(body.outsourcingInterest)

    if (!firstName || !lastName || !email || !phone || !location || !company || !staffCount) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400, headers })
    }

    const payload: InquiryPayload = {
      firstName,
      lastName,
      email,
      phone,
      location,
      company,
      staffCount,
      message,
      marketing,
      outsourcingInterest,
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com"
    const smtpPort = Number(process.env.SMTP_PORT || 465)
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : smtpPort === 465
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS
    const smtpFrom = process.env.SMTP_FROM || (smtpUser ? `Signature Outsourcing <${smtpUser}>` : "Signature Outsourcing <info@signatureoutsourcing.com>")
    const contactTo = process.env.CONTACT_TO_EMAIL || smtpUser || "info@signatureoutsourcing.com"

    if (!smtpUser || !smtpPass) {
      console.error("SMTP credentials are not configured (SMTP_USER / SMTP_PASS missing)")
      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured on the server.",
        },
        { status: 500, headers },
      )
    }

    const referenceId = `SO-${Date.now().toString(36).toUpperCase()}`
    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Manila",
    })

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const info = await transporter.sendMail({
      from: smtpFrom,
      to: contactTo,
      cc: email,
      replyTo: `${firstName} ${lastName} <${email}>`,
      subject: `[${referenceId}] New Staffing Inquiry: ${firstName} ${lastName} — ${company}`,
      text: buildInquiryEmailText(payload, referenceId, submittedAt),
      html: buildInquiryEmailHtml(payload, referenceId, submittedAt),
    })

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your inquiry has been sent successfully. You'll also receive a confirmation copy at your email address.",
        messageId: info.messageId,
        referenceId,
      },
      { status: 200, headers },
    )
  } catch (error) {
    const errMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("SMTP contact route error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Unable to send your message right now. Please try again or email info@signatureoutsourcing.com.",
        error: errMessage,
      },
      { status: 500, headers },
    )
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  })
}
