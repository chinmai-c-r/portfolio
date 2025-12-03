import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { projects } from "./utils";

const Projects = () => {
  return (
    <section id="portfolio-section" className="py-16 px-6 bg-secondary">
      <div className="mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          My <span className="text-primary">Projects</span>
        </motion.h2>

        <Swiper
          rewind={true}
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1} // Default for small screens
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 6000 }}
          breakpoints={{
            640: { slidesPerView: 1 }, // Mobile
            768: { slidesPerView: 2 }, // Tablets
            1024: { slidesPerView: 3 }, // Small desktops
            1280: { slidesPerView: 4 }, // Large screens
            1440: { slidesPerView: 5 }, // Large screens
          }}
        >
          {projects.map((project, index) => (
            <SwiperSlide
              key={index}
              className="bg-background p-4 rounded-lg h-full"
            >
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={10}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 2000 }}
                className="rounded-lg"
              >
                {project.images.map((image, imgIndex) => (
                  <SwiperSlide key={imgIndex} className="p-2">
                    <img
                      src={image}
                      alt={`${project.name} image ${imgIndex + 1}`}
                      className="w-full h-32 object-contain rounded-lg"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="mt-4 flex flex-col space-y-4 p-4 border-t">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      {project.link ? (
                        <Link href={project.link} target="_blank">
                          <p className="text-xl font-semibold text-primary line-clamp-1">
                            {project.name}
                          </p>
                        </Link>
                      ) : (
                        <p className="text-xl font-semibold text-primary line-clamp-1">
                          {project.name}
                        </p>
                      )}
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">{project.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <p className="text-gray-400 line-clamp-3 overflow-hidden">
                        {project.description}
                      </p>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">{project.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <div className="min-h-[72px]">
                  <div className="mt-4 flex flex-wrap gap-2 overflow-auto w-full">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs opacity-60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Projects;
