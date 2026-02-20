import { createShortUrl, getOriginalUrl } from "../services/url.service.js";

export const shortenUrl = async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortCode = await createShortUrl(url);

  const baseUrl = process.env.BASE_URL;

  res.json({
    shortUrl: `${baseUrl}/${shortCode}`,
  });
};

export const redirectUrl = async (req, res) => {
  const { code } = req.params;

  const originalUrl = await getOriginalUrl(code);

  if (!originalUrl) {
    return res.status(404).json({ error: "URL not found" });
  }

  res.redirect(originalUrl);
};