import Head from "next/head";
import data from "../../data/portfolio.json";

const Seo = ({
  title,
  description,
  path = "/",
  image,
  type = "website",
  jsonLd,
}) => {
  const siteUrl = (data.siteUrl || "").replace(/\/$/, "");
  const url = `${siteUrl}${path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${siteUrl}${image}`
    : null;
  const fullTitle = title
    ? title.includes(data.name)
      ? title
      : `${title} | ${data.name}`
    : data.name;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />

      <meta property="og:site_name" content={data.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description && (
        <meta property="og:description" content={description} />
      )}
      <meta property="og:url" content={url} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta property="og:locale" content="en_KE" />

      <meta name="twitter:card" content={ogImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={fullTitle} />
      {description && (
        <meta name="twitter:description" content={description} />
      )}
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              Array.isArray(jsonLd) ? jsonLd : [jsonLd]
            ),
          }}
        />
      )}
    </Head>
  );
};

export default Seo;