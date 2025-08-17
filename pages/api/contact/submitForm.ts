// pages/api/contact.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

type FormData = {
  name: string;
  email: string;
  message: string;
  ['bot-field']?: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const data = req.body as FormData;

      // Check the honeypot field
      if (data['bot-field']) {
        return res.status(400).json({ message: 'Spam submission detected' });
      }

      // Nodemailer transport setup
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: '', // your Gmail address (app password required)
          pass: process.env.GMAIL_PASSCODE,
        },
      });

      const mailOptions = {
        from: data.email,
        to: 'youremail@gmail.com',
        subject: 'Site Form Submission',
        text: `Name: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`,
      };

      // Send the email
      await transporter.sendMail(mailOptions);

      return res.status(200).json({ message: 'Form submitted successfully' });
    } catch (error) {
      console.error('Internal Server Error:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
