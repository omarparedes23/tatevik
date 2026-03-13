"use client";

import Image    from "next/image";
import { motion } from "framer-motion";
import { GalleryImage } from "@/lib/types";
import { cn }   from "@/lib/utils";

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="masonry-grid">
      {images.map((image, i) => (
        <motion.div
          key={image.src}
          className="masonry-item group relative overflow-hidden rounded-sm cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className={cn("relative overflow-hidden", "bg-beige-200")}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className={cn(
                "w-full object-cover transition-transform duration-700 ease-editorial",
                "group-hover:scale-105"
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Hover overlay */}
            <div className={cn(
              "absolute inset-0 bg-brown-700/0 group-hover:bg-brown-700/30",
              "transition-all duration-500 flex items-end p-4"
            )}>
              <p className={cn(
                "text-beige-100 text-sm font-sans opacity-0 group-hover:opacity-100",
                "transition-all duration-300 translate-y-2 group-hover:translate-y-0"
              )}>
                {image.alt}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
