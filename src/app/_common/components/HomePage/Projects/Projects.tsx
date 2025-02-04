/* eslint-disable @next/next/no-img-element */
import { Button } from "@/components/ui/button";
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
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          My <span className="text-primary">Projects</span>
        </motion.h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 6000 }}
          className="rounded-lg shadow-lg"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index} className="bg-white">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={10}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 2000 }}
                className="rounded-lg "
              >
                {project.images.map((image, imgIndex) => (
                  <SwiperSlide key={imgIndex} className="p-4">
                    <img
                      src={image}
                      alt={`${project.name} image ${imgIndex + 1}`}
                      className="w-full h-64 object-contain rounded-lg "
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="mt-4 flex flex-col space-y-4  p-4 h-full border-t border-muted rounded-lg">
                <h3 className="text-2xl font-semibold text-primary">
                  {project.name}
                </h3>
                <p className="text-gray-400">{project.description}</p>
                <div className="mt-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-primary text-primary-foreground px-2 py-1 rounded-lg mr-2 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link ? (
                  <div className="flex flex-row w-full justify-end">
                    <Link href={project.link} target="_blank">
                      <Button size={"sm"}>View Project</Button>
                    </Link>
                  </div>
                ) : (
                  <Button className="invisible" size={"sm"}>
                    View Project
                  </Button>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Projects;
