import nodemailer from 'nodemailer';
import Handlebars from 'handlebars';

interface SendEmailOptions {
  to: string;
  subject: string;
  templateBody: string;
  variables: Record<string, any>;
  smtpConfig: {
    host: string;
    port: number;
    secure: boolean;
    auth: {
      user: string;
      pass: string;
    };
  };
}

export class EmailService {
  static async sendWithSMTP(options: SendEmailOptions) {
    const { to, subject, templateBody, variables, smtpConfig } = options;

    // Compile template
    const template = Handlebars.compile(templateBody);
    const html = template(variables);

    // Create transporter
    const transporter = nodemailer.createTransport(smtpConfig);

    // Send email
    const info = await transporter.sendMail({
      from: smtpConfig.auth.user,
      to,
      subject,
      html,
    });

    return info;
  }
}
