import { SectionTitle } from '../ui/SectionTitle';
import { GlassCard } from '../ui/GlassCard';
import { openSourceContributions } from '@/data/portfolio';
import { ExternalLink, GitBranch } from 'lucide-react';

export function OpenSource() {
  return (
    <section id="opensource" className="py-12">
      <SectionTitle title="Open Source Contributions" />
      <div className="space-y-6">
        {openSourceContributions.map((contribution, index) => (
          <GlassCard key={index} className="p-6 hover:scale-[1.02] transition-transform">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-light-ink dark:text-retro-cream">
                    {contribution.project}
                  </h3>
                  <span className="px-3 py-1 text-xs font-medium bg-retro-blue/20 text-retro-blue dark:bg-retro-blue/30 rounded-full">
                    {contribution.role}
                  </span>
                </div>
                <p className="text-light-muted dark:text-retro-cream/70 mb-4">
                  {contribution.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-light-muted dark:text-retro-cream/60">
                  <div className="flex items-center gap-1">
                    <GitBranch className="w-4 h-4" />
                    <span>{contribution.commits} commits</span>
                  </div>
                </div>
              </div>
              <a
                href={contribution.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-retro-blue text-white rounded-lg hover:bg-retro-blue/90 transition-colors"
              >
                <span>View PR</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
