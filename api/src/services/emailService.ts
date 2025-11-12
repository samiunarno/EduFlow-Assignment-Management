import createTransporter from '../config/email.ts';

export interface EmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer;
    contentType: string;
  }>;
}

export const sendEmail = async (options: EmailOptions): Promise<string> => {
  const transporter = createTransporter();
  
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: options.html,
    attachments: options.attachments,
  };

  const info = await transporter.sendMail(mailOptions);
  return info.messageId;
};

export const sendAssignmentSubmission = async (
  studentName: string,
  assignmentTitle: string,
  filename: string,
  fileBuffer: Buffer
): Promise<string> => {
  const subject = `New Assignment Submission: ${assignmentTitle}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">New Assignment Submission</h2>
      
      <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Student:</strong> ${studentName}</p>
        <p><strong>Assignment:</strong> ${assignmentTitle}</p>
        <p><strong>Filename:</strong> ${filename}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      </div>
      
      <p>The submission is attached to this email as a PDF file.</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
      <p style="color: #64748b; font-size: 12px;">
        This is an automated message from the EduFlow Assignment Management System.
      </p>
    </div>
  `;

  return sendEmail({
    to: process.env.EMAIL_TO!,
    subject,
    html,
    attachments: [
      {
        filename,
        content: fileBuffer,
        contentType: 'application/pdf',
      },
    ],
  });
};