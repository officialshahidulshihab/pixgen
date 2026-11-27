import { Card, Chip } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FaHeart } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

const PictureCard = ({ img }) => {
  const {
    title,
    id,
    prompt,
    category,
    model,
    likes,
    imageUrl,
    downloads,
    tags,
  } = img;
  const visibleTags = tags.slice(0, 3);
  const extraTags = tags.length - visibleTags.length;
  return (
    <Card className="h-full">
      {/* Image + category badge */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
        <Image
          src={imageUrl}
          alt={title}
          fill
          
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute left-2 top-2">
          <Chip color="accent" variant="primary" size="sm">
            {category}
          </Chip>
        </div>
      </div>

      {/* Title + prompt */}
      <Card.Header>
        <Card.Title className="line-clamp-1">{title}</Card.Title>
        <Card.Description className="line-clamp-2">{prompt}</Card.Description>
      </Card.Header>

      {/* Model + tags */}
      <Card.Content className="space-y-3">
        <Chip variant="soft" size="sm">
          {model}
        </Chip>

        <div className="flex flex-wrap gap-2">
          {visibleTags.map((tag) => (
            <Chip key={tag} variant="secondary" size="sm">
              #{tag}
            </Chip>
          ))}
          {extraTags > 0 && (
            <Chip variant="tertiary" size="sm">
              +{extraTags}
            </Chip>
          )}
        </div>
      </Card.Content>

      {/* Stats + link */}
      <Card.Footer className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1">
            <FaHeart className="text-red-500" />
           {likes.toLocaleString("en-US")}
          </span>
          <span className="flex items-center gap-1 opacity-70">
            <FiDownload />
           {downloads.toLocaleString("en-US")}
          </span>
        </div>

        <Link
          href={`/pictures/${id}`}
          className="text-sm font-semibold hover:underline"
        >
          View →
        </Link>
      </Card.Footer>
    </Card>
  );
};

export default PictureCard;
