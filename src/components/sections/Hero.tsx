import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "../ui/Icons";
import { socialLinks } from "@/data/portfolio";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
};

export const Hero = () => {
  return (
    <section id="hero" className="pt-28 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-mono text-xs tracking-widest uppercase text-retro-orange mb-4">
          Senior Backend Engineer
        </p>

        <h1 className="text-3xl md:text-4xl font-semibold text-light-ink dark:text-retro-cream mb-6">
          I build backend systems that are reliable, scalable, and practical to operate.
        </h1>

        <div className="space-y-4 text-light-muted dark:text-retro-paper/80 leading-relaxed max-w-3xl">
          <p>
            I’m a backend software engineer with{" "}
            <span className="text-retro-orange font-medium">5 years</span> of
            experience building and owning distributed backend systems. My work
            usually spans low-level design, implementation, and production
            monitoring, with a strong focus on{" "}
            <span className="font-medium text-light-ink dark:text-retro-cream">
              event-driven architectures
            </span>{" "}
            , reliability, scalability, and performance under real traffic.
          </p>
          <p>
            I work mainly with{" "}
            
            <span className="font-medium text-light-ink dark:text-retro-cream">
              Node.js
            </span>
            ,{" "}
            <span className="font-medium text-light-ink dark:text-retro-cream">
              Java Spring Boot
            </span>
            , or wiring things together on{" "}
            <span className="font-medium text-light-ink dark:text-retro-cream">
              AWS
            </span>
            . The goal is straightforward: build systems that are easy to
            reason about, scale cleanly, and are maintainable for the team
            working on them.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <p className="text-sm text-light-muted dark:text-retro-paper/60 mb-3">
            Where to find me
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap];
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="p-2.5 rounded-lg bg-light-fill dark:bg-retro-gray/30 text-light-muted dark:text-retro-paper/70 hover:text-retro-orange hover:bg-retro-orange/10 transition-all"
                  aria-label={link.name}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
