
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,

  title: {
    default: "RIHVA | Indian Clothing Brand from Delhi",
    template: "%s | RIHVA",
  },

  description:
    "RIHVA is an emerging Indian clothing brand based in Delhi, bringing contemporary unisex fashion, everyday comfort and individual expression.",

  applicationName: "RIHVA", 

  keywords: [
    "RIHVA",
    "RIHVA clothing",
    "RIHVA India",
    "RIHVA Delhi",
    "Indian clothing brand",
    "Delhi fashion brand",
    "unisex fashion India",
    "contemporary streetwear",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RIHVA",
    title: "RIHVA | Born in Delhi. Made for Expression.",
    description:
      "Discover RIHVA, an emerging Indian clothing brand.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RIHVA",
    url: siteUrl || undefined,
    logo: siteUrl
      ? `${siteUrl}/rihva-logo.png`
      : undefined,
    description:
      "RIHVA is an emerging contemporary clothing brand based in Delhi, India.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en-IN">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}
