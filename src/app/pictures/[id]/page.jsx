import { getAllData } from "@/lib/getData";
import { Card, Chip, Separator,  } from "@heroui/react";
import Image from "next/image";
import { BiHeart } from "react-icons/bi";
import { FaWandSparkles } from "react-icons/fa6";
import { GiSparkles } from "react-icons/gi";
import { LuArrowDownToLine } from "react-icons/lu";

const PictureDetails = async ({ params }) => {
  const data = await getAllData();
  const { id } = await params;
  const image = data.find((img) => img.id === Number(id));
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const details = [
    { label: "AI Model", value: image?.model },
    { label: "Category", value: image?.category },
    { label: "Resolution", value: image?.resolution },
    { label: "Created", value: formatDate(image?.createdAt) },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-default-400">
            <span>Explore</span>
            <span>/</span>
            <span>{image.category}</span>
            <span>/</span>
            <span className="text-foreground">Details</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Artwork Details
          </h1>

          <p className="mt-2 text-sm text-default-500">
            Explore the prompt and creative details behind this artwork.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:gap-12">
          {/* Image Preview */}
          <section className="min-w-0">
            <div className="relative overflow-hidden rounded-3xl border border-default-200/70 bg-default-100">
              <div className="absolute left-4 top-4 z-10">
                <Chip
                  size="sm"
                  variant="flat"
                  className="bg-background/90 text-foreground backdrop-blur-md"
                >
                  <GiSparkles size={13} />
                  AI Generated
                </Chip>
              </div>

              <Image
                src={image.imageUrl}
                alt={image.title}
                width={500}
                height={500}
                className="mx-auto m-h-[850px] w-full object-contain"
              />
            </div>

            {/* Image Statistics */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-default-500">
                <span>{image.resolution}</span>
                <span className="size-1 rounded-full bg-default-400" />
                <span>Portrait</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-default-500">
                  <BiHeart size={17} />
                  <span>{image.likes} likes</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-default-500">
                  <LuArrowDownToLine size={17} />
                  <span>{image.downloads} downloads</span>
                </div>
              </div>
            </div>
          </section>

          {/* Details */}
          <section className="flex min-w-0 flex-col">
            {/* Title */}
            <div className="mb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Chip size="sm" color="secondary" variant="flat">
                  {image.category}
                </Chip>

                <span className="text-xs text-default-400">
                  {formatDate(image.createdAt)}
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {image.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-default-500">
                A carefully crafted AI-generated portrait with realistic
                details, soft lighting, and beautiful photographic depth.
              </p>
            </div>

            {/* Prompt */}
            <Card className="gap-0 border border-default-200/70 bg-content1 shadow-none">
              <div className="flex items-center gap-3 px-5 pt-5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FaWandSparkles size={18} />
                </div>

                <div>
                  <h3 className="font-semibold">AI Prompt</h3>
                  <p className="text-xs text-default-400">
                    Original generation prompt
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-4">
                <p className="text-sm leading-7 text-default-600">
                  {image.prompt}
                </p>
              </div>
            </Card>

            {/* Generation Details */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold tracking-tight">
                  Generation details
                </h3>

                <span className="text-xs text-default-400">Specifications</span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-default-200/70">
                {details.map((detail, index) => (
                  <div key={detail.label}>
                    <div className="flex items-center justify-between gap-4 px-4 py-4">
                      <span className="text-sm text-default-500">
                        {detail.label}
                      </span>

                      <span className="text-sm font-medium">
                        {detail.value}
                      </span>
                    </div>

                    {index !== details.length - 1 && (
                      <Separator className="opacity-60" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold tracking-tight">
                Related tags
              </h3>

              <div className="flex flex-wrap gap-2">
                {image.tags.map((tag) => (
                  <Chip
                    key={tag}
                    variant="bordered"
                    radius="lg"
                    className="text-default-600"
                  >
                    #{tag}
                  </Chip>
                ))}
              </div>
            </div>

            {/* Bottom Information */}
            <div className="mt-8 rounded-2xl border border-default-200/70 bg-default-50 p-5">
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GiSparkles size={19} />
                </div>

                <div>
                  <h3 className="font-semibold">Find your next inspiration</h3>

                  <p className="mt-1 text-sm leading-6 text-default-500">
                    Explore creative AI artwork and discover new prompts for
                    your next project.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PictureDetails;
