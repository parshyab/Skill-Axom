import { PageHero } from "./PageHero";

export function InnerPage({
  title,
  description,
  image = "/images/cinematic-learning.svg",
  imageAlt = "Skill Axom",
  children,
}: {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-24 md:px-8 md:pt-28">
      <PageHero title={title} description={description} imageSrc={image} imageAlt={imageAlt} />
      {children}
    </div>
  );
}