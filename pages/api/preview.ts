// pages/api/preview.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function preview(req: NextApiRequest, res: NextApiResponse) {
  const slugParam = req.query.slug;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam || '';

  // Extract query params part from URL
  const params = req.url?.split('?') ?? [];

  // Check secret token
  if (req.query.secret !== process.env.STORYBLOK_TOKEN) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  // Enable Next.js Preview Mode
  res.setPreviewData({});

  // Fix cookies so they can be read in iframe (SameSite=None; Secure)
  const cookies = res.getHeader('Set-Cookie');

  if (Array.isArray(cookies)) {
    res.setHeader(
      'Set-Cookie',
      cookies.map(cookie => cookie.replace('SameSite=Lax', 'SameSite=None;Secure'))
    );
  }

  // Redirect to slug path with original query string (if any)
  res.redirect(`/${slug}${params[1] ? `?${params[1]}` : ''}`);
}
