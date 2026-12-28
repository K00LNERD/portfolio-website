import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import MetricCounter from "./MetricCounter";

interface Metric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

interface MediaItem {
  type: "image" | "video";
  url?: string;
  placeholder?: boolean;
  aspectRatio?: "landscape" | "portrait";
  alt?: string;
  /** Keep the top of the image visible when it is cropped (useful for screenshots) */
  alignTop?: boolean;
}

interface ExperienceCardProps {
  company: string;
  role: string;
  duration: string;
  location?: string;
  description: string;
  achievements: string[];
  metrics?: Metric[];
  technologies?: string[];
  media?: MediaItem[];
  isCurrent?: boolean;
  variant?: "default" | "highlight";
  customMediaLayout?: boolean;
}

const ExperienceCard = ({
  company,
  role,
  duration,
  location,
  description,
  achievements,
  metrics = [],
  technologies = [],
  media = [],
  isCurrent = false,
  variant = "default",
  customMediaLayout = false,
}: ExperienceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`relative p-6 md:p-8 rounded-2xl transition-all duration-500 hover-glow ${
        variant === "highlight"
          ? "glass gradient-border"
          : "glass"
      }`}
    >
      {/* Latest badge */}
      {isCurrent && (
        <div className="absolute -top-3 right-8">
          <Badge className="bg-success/20 text-success border-success/30 px-4 py-1 animate-pulse-glow">
            <span className="w-2 h-2 bg-success rounded-full mr-2 inline-block" />
            Latest
          </Badge>
        </div>
      )}

      <div className={`grid grid-cols-1 ${media.length > 0 ? "lg:grid-cols-3" : ""} gap-6`}>
        {/* Main content */}
        <div className={`${media.length > 0 ? "lg:col-span-2" : ""} space-y-6`}>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-1">
                {role}
              </h3>
              <p className="text-lg text-primary font-medium">{company}</p>
            </div>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{duration}</span>
              </div>
              {location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{description}</p>

          {/* Metrics */}
          {metrics.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {metrics.map((metric, index) => (
                <MetricCounter
                  key={index}
                  value={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                  label={metric.label}
                />
              ))}
            </div>
          )}

          {/* Achievements */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Key Achievements
            </h4>
            <ul className="space-y-2">
              {achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-2 text-sm"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors text-xs"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Media Gallery - 1/3 width - Only show if media is provided */}
        {media.length > 0 && (
          <div className="lg:col-span-1">
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Gallery
            </h4>
            <div className={customMediaLayout ? "grid grid-cols-1 gap-3" : "grid grid-cols-2 lg:grid-cols-1 gap-3"}>
              {media.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative group ${item.type === "video" ? "" : "cursor-pointer"}`}
                >
                  <div className={`${item.aspectRatio === "portrait" ? "aspect-[3/4]" : "aspect-video"} rounded-xl overflow-hidden bg-black relative`}>
                    {item.type === "video" ? (
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls={false}
                        disablePictureInPicture
                        className="w-full h-full object-cover"
                      >
                        <source src={item.url} type="video/webm" />
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.alt ?? "Project media"}
                        className={`w-full h-full object-cover ${item.alignTop ? "object-top" : ""} group-hover:scale-105 transition-transform duration-300`}
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
