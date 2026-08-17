import { Helmet } from "react-helmet-async";

export default function SEO({
    title,
    description,
    image = "https://mgocsmthumpamondiocese.in/logo.png",
    url = "https://mgocsmthumpamondiocese.in",
    schema,
}) {
    const defaultSchemas = [{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "MGOCSM Diocese of Thumpamon",
        url: "https://mgocsmthumpamondiocese.in",
        logo: "https://mgocsmthumpamondiocese.in/logo.png",
    }];

    const structuredData = schema ? [...defaultSchemas, ...schema] : defaultSchemas;

    return (
        <Helmet>

            <title>{title}</title>

            <meta
                name="description"
                content={description}
            />

            <meta
                name="keywords"
                content="MGOCSM, Diocese of Thumpamon, Orthodox Church, Kerala, Students Movement, MGOCSM Diocese"
            />

            <meta name="robots" content="index, follow" />

            <link rel="canonical" href={url} />

            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {structuredData.map((item, index) => (
                <script key={`${item['@type']}-${index}`} type="application/ld+json">
                    {JSON.stringify(item)}
                </script>
            ))}

        </Helmet>
    );
}