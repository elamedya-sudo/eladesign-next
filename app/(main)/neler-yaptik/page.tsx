import PortfolioClient from "./PortfolioClient";
import { getVisibleProjects } from "@/sanity/lib/projects";

export const metadata = {
  title: "Web Tasarım ve Özel Yazılım Referansları | Portfolyo",
  description: "Ela Teknoloji'nin kurumsal web tasarım, e-ticaret ve özel yazılım projelerini inceleyin.",
  alternates: { canonical: "https://www.eladesign.org/neler-yaptik" },
};

export default async function PortfolioPage() {
  const projects = (await getVisibleProjects()).map(p => ({...p, body:undefined, content:undefined}));
  const breadcrumbSchema = {
    "@context":"https://schema.org", "@type":"BreadcrumbList",
    itemListElement:[
      {"@type":"ListItem",position:1,name:"Anasayfa",item:"https://www.eladesign.org/"},
      {"@type":"ListItem",position:2,name:"Referanslarımız",item:"https://www.eladesign.org/neler-yaptik"},
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}} />
    <PortfolioClient projects={projects} />
  </>;
}
