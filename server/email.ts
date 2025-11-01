import nodemailer from "nodemailer";

// Create reusable transporter
// For production, configure with real SMTP credentials
// For development, we'll use a test account
let transporter: nodemailer.Transporter | null = null;

async function getTransporter() {
  if (transporter) return transporter;

  // For development/testing, you can use Ethereal Email (test account)
  // In production, replace this with actual SMTP configuration
  try {
    const testAccount = await nodemailer.createTestAccount();
    
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.ethereal.email",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || testAccount.user,
        pass: process.env.SMTP_PASS || testAccount.pass,
      },
    });

    console.log("📧 Email transporter configured (test mode)");
    return transporter;
  } catch (error) {
    console.error("❌ Failed to create email transporter:", error);
    // Return a mock transporter that logs instead of sending
    return {
      sendMail: async (mailOptions: any) => {
        console.log("📧 [Mock Email] Would send:", mailOptions);
        return { messageId: "mock-" + Date.now() };
      },
    } as nodemailer.Transporter;
  }
}

export async function sendContactNotification(contactData: {
  name: string;
  email: string;
  phone?: string;
  serviceInterest: string;
  message: string;
}) {
  try {
    const transporter = await getTransporter();

    const mailOptions = {
      from: '"Prepadoo Academy Website" <noreply@prepadooacademy.com>',
      to: "admin@prepadooacademy.com",
      subject: `New Contact Form Submission - ${contactData.serviceInterest}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6b35;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${contactData.name}</p>
            <p><strong>Email:</strong> ${contactData.email}</p>
            ${contactData.phone ? `<p><strong>Phone:</strong> ${contactData.phone}</p>` : ''}
            <p><strong>Service Interest:</strong> ${contactData.serviceInterest}</p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-line;">${contactData.message}</p>
          </div>
          <p style="color: #666; font-size: 12px;">
            This email was sent from the Prepadoo Academy contact form.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Contact notification email sent:", info.messageId);
    
    // Log preview URL for test emails
    if (process.env.NODE_ENV !== "production") {
      console.log("📧 Preview URL:", nodemailer.getTestMessageUrl(info));
    }
    
    return info;
  } catch (error) {
    console.error("❌ Failed to send contact notification:", error);
    // Don't throw - we don't want to fail the contact submission if email fails
    return null;
  }
}

export async function sendPaymentConfirmation(paymentData: {
  customerName: string;
  customerEmail: string;
  planName: string;
  amount: number;
  razorpayPaymentId: string;
}) {
  try {
    const transporter = await getTransporter();

    const mailOptions = {
      from: '"Prepadoo Academy" <noreply@prepadooacademy.com>',
      to: paymentData.customerEmail,
      subject: `Payment Confirmation - ${paymentData.planName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6b35;">Payment Successful!</h2>
          <p>Dear ${paymentData.customerName},</p>
          <p>Thank you for enrolling in <strong>${paymentData.planName}</strong>.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Program:</strong> ${paymentData.planName}</p>
            <p><strong>Amount Paid:</strong> ₹${(paymentData.amount / 100).toLocaleString("en-IN")}</p>
            <p><strong>Payment ID:</strong> ${paymentData.razorpayPaymentId}</p>
          </div>

          <p>We'll be in touch shortly with next steps and program details.</p>
          
          <p>Best regards,<br>
          <strong>Raghuveer Pasapula</strong><br>
          Prepadoo Academy</p>
          
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            If you have any questions, please contact us at admin@prepadooacademy.com
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Payment confirmation email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Failed to send payment confirmation:", error);
    return null;
  }
}
