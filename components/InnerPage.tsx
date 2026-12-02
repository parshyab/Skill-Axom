import { PageHero } from "./PageHero";
import { visuals } from "@/lib/visuals";

export function InnerPage({
  title,
  description,
  image = visuals.learning,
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
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <PageHero title={title} description={description} imageSrc={image} imageAlt={imageAlt} />
      {children}
    </div>
  );
}