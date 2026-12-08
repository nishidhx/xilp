import { Hero } from "@/components/common/hero";
import { GithubHeatmap } from "@/components/github/github-heatmap";
import { Blogs } from "@/components/landing/blog/Blog";
import { Experience } from "@/components/landing/work/Experience";
import { OSS_Section } from "@/components/oss/OSS-Section";
import { ProjectSection } from "@/components/projects/projectSection";
import { siteUrl } from "@/config/site";
import { fetchGitHubContributions } from "@/lib/github";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nishidh Singh",
  alternateName: "xnishidh",
  url: siteUrl.toString(),
  authors: [{
    name: "Nishidh Singh",
    url: "https://github.com/nishidhx",
    email: "xnishidh.codes@imgmail.com",
    linkedin: "nishidh0singh04",
    twitter: "xnishidh",
    github: "nishidhx",
    medium: "Nishidh Singh",
  }],
  image:
    "https://res.cloudinary.com/ddyqtrozr/image/upload/v1795612134/cropped_circle_image_zjtcfb.png",
  email: "xnishidh.codes@gmail.com",
  jobTitle: "Software Engineer",
  description:
    "Nishidh Singh is a software engineer and open-source contributor whose work includes a merged NumPy documentation fix and Aurenith EMS.",
  sameAs: [
    "https://github.com/nishidhx",
    "https://x.com/xnishidh",
    "https://www.linkedin.com/in/nishidh0singh04/",
    "https://medium.com/@xnishidh.codes",
  ],
  knowsAbout: [
    "Open-source software",
    "NumPy",
    "Python",
    "Software engineering",
    "Aurenith EMS",
  ],
};

export default async function Home() {
  const initialContributions = await fetchGitHubContributions(
    "nishidhx",
    "last",
    AbortSignal.timeout(4000),
  );

  return (
    <div className="min-h-screen mx-auto max-w-2xl pt-10 scroll-smooth">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <GithubHeatmap username="nishidhx" initialData={initialContributions} />
      <OSS_Section />
      <Experience />
      <Blogs />
      <ProjectSection />
    </div>
  );
}
