/** @jsxImportSource react */
import {
  Carousel,
  CarouselControl,
  CarouselItemGroup,
  CarouselItem,
  CarouselPrevTrigger,
  CarouselNextTrigger,
  CarouselIndicatorGroup,
  CarouselIndicator,
} from "@ark-preset/react";

const images = [
  { src: "https://picsum.photos/seed/carousel-1/600/400", alt: "Mountain landscape" },
  { src: "https://picsum.photos/seed/carousel-2/600/400", alt: "Ocean view" },
  { src: "https://picsum.photos/seed/carousel-3/600/400", alt: "Forest trail" },
  { src: "https://picsum.photos/seed/carousel-4/600/400", alt: "Cityscape" },
  { src: "https://picsum.photos/seed/carousel-5/600/400", alt: "Desert dunes" },
];

export default function CarouselAutoplayDemo() {
  return (
    <div>
      <Carousel slideCount={images.length} autoplay className="w-full max-w-lg mx-auto">
        <CarouselControl>
          <CarouselPrevTrigger className="inline-flex items-center justify-center size-9 rounded-md border border-input bg-background hover:bg-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </CarouselPrevTrigger>
          <CarouselItemGroup>
            {images.map((image, index) => (
              <CarouselItem
                key={index}
                index={index}
                className="flex-0 flex-shrink-0 min-w-0 w-full"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </CarouselItem>
            ))}
          </CarouselItemGroup>
          <CarouselNextTrigger className="inline-flex items-center justify-center size-9 rounded-md border border-input bg-background hover:bg-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </CarouselNextTrigger>
        </CarouselControl>
        <CarouselIndicatorGroup className="flex justify-center gap-2 mt-4">
          {images.map((_, index) => (
            <CarouselIndicator
              key={index}
              index={index}
              className="size-2.5 rounded-full bg-muted data-[current]:bg-foreground cursor-pointer transition-colors"
            />
          ))}
        </CarouselIndicatorGroup>
      </Carousel>
    </div>
  );
}
