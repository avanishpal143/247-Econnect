import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'E-Connect';
const BASE_URL  = 'https://24x7econnect.com';
const DEFAULT_IMG = `${BASE_URL}/og-image.png`;

/**
 * SEOMeta — drop into any page for per-route meta tags.
 *
 * Usage:
 *   <SEOMeta
 *     title="SMS Termination"
 *     description="High-delivery A2P messaging via direct carrier routes..."
 *     path="/solutions/sms-termination"
 *   />
 */
export default function SEOMeta({ title, description, path = '', image = DEFAULT_IMG, noIndex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Carrier-Grade SMS & Voice Infrastructure`;
  const url = `${BASE_URL}${path}`;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* OpenGraph */}
      <meta property="og:title"       content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url"         content={url} />
      <meta property="og:image"       content={image} />
      <meta property="og:type"        content="website" />
      <meta property="og:site_name"   content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image"       content={image} />
    </Helmet>
  );
}
