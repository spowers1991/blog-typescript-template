// pages/api/exit-preview.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function exit(req: NextApiRequest, res: NextApiResponse) {
  const { slug = '' } = req.query;

  // Exit the current user from "Preview Mode"
  res.clearPreviewData();

  // Ensure Set-Cookie headers use SameSite=None;Secure
  const cookies = res.getHeader('Set-Cookie');

  if (Array.isArray(cookies)) {
    res.setHeader(
      'Set-Cookie',
      cookies.map((cookie) =>
        cookie.replace('SameSite=Lax', 'SameSite=None;Secure')
      )
    );
  }

  // Redirect to the provided slug or root
  res.redirect(`/${slug}`);
}
