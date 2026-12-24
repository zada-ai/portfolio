import { projectsData } from "./portfolioData";

export const SITE_URL = "https://portfolio-nu-two-7he3oxoz0b.vercel.app";
export const SITE_NAME = "Sohaib Mehmood Portfolio";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/sohaib-portrait.webp`;

interface MetaInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  image?: string;
}

export function buildSeoMeta({
  title,
  description,
  path = "/",
  keywords = "Sohaib Mehmood, AI Automation Developer, Full Stack Developer Pakistan, n8n Automation, Make Workflows, AI Voice Calling Agent, FreeSWITCH, Deepgram, React.js, Next.js, Laravel Developer, Rawalpindi",
  image = DEFAULT_OG_IMAGE,
}: MetaInput) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { name: "author", content: "Sohaib Mehmood" },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { name: "googlebot", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: canonicalUrl },

    // Open Graph (Off-Page / Social Sharing)
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "en_US" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: title },

    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export function buildStructuredData() {
  const liveProjects = projectsData.filter((p) => p.liveUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Sohaib Mehmood",
        url: `${SITE_URL}/`,
        image: DEFAULT_OG_IMAGE,
        jobTitle: "AI Automation & Full Stack Developer",
        description:
          "AI Automation & Full Stack Developer specializing in n8n & Make workflows, self-hosted AI voice calling agents, React.js, Next.js, and Laravel.",
        email: "mailto:sohaibmehmood0067@gmail.com",
        telephone: "+92-324-5032005",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rawalpindi",
          addressCountry: "PK",
        },
        worksFor: {
          "@type": "Organization",
          name: "Invisco Marketing",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Hamdard University",
        },
        sameAs: [
          "https://github.com/zada-ai",
          "https://www.linkedin.com/in/sohaib-mehmood-5746b3379",
        ],
        knowsAbout: [
          "AI Voice Agents",
          "n8n Workflow Automation",
          "Make.com",
          "FreeSWITCH",
          "Deepgram",
          "OpenRouter LLMs",
          "React.js",
          "Next.js",
          "Laravel",
          "PHP",
          "Tailwind CSS",
          "MySQL",
          "PostgreSQL",
          "Supabase",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description:
          "Portfolio of Sohaib Mehmood — AI Automation & Full Stack Developer.",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Featured Production Projects by Sohaib Mehmood",
        itemListElement: liveProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: project.liveUrl,
          description: project.description,
        })),
      },
    ],
  };
}
