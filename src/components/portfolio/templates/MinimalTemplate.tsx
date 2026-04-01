import { PortfolioData } from '@/types/portfolio';
import { Github, Linkedin, Twitter, Globe, ArrowUpRight } from 'lucide-react';

export default function MinimalTemplate({ data, colors }: { data: PortfolioData; colors: { primary: string; bg: string; card: string; text: string; muted: string } }) {
  return (
    <div className="min-h-full p-8 max-w-lg mx-auto space-y-10" style={{ background: colors.bg, color: colors.text }}>
      {/* Header */}
      <div className="space-y-3 animate-fade-up">
        <div className="flex items-center gap-4">
          {data.avatarUrl ? (
            <img src={data.avatarUrl} alt={data.name} className="w-14 h-14 rounded-full object-cover" />
          ) : (
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold" style={{ background: `${colors.primary}15`, color: colors.primary }}>
              {data.name.charAt(0) || '?'}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold">{data.name || 'Your Name'}</h1>
            <p className="text-sm" style={{ color: colors.muted }}>{data.role || 'Your Role'}</p>
          </div>
        </div>
        {data.bio && <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{data.bio}</p>}
        
        {Object.values(data.social).some(Boolean) && (
          <div className="flex gap-4 text-xs" style={{ color: colors.primary }}>
            {data.social.github && <a href={data.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline"><Github className="w-3 h-3" />GitHub</a>}
            {data.social.linkedin && <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline"><Linkedin className="w-3 h-3" />LinkedIn</a>}
            {data.social.twitter && <a href={data.social.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline"><Twitter className="w-3 h-3" />Twitter</a>}
            {data.social.website && <a href={data.social.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline"><Globe className="w-3 h-3" />Website</a>}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px" style={{ background: `${colors.text}10` }} />

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="space-y-3 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: colors.muted }}>Expertise</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {data.skills.map((skill, i) => (
              <span key={i} className="text-sm" style={{ color: colors.text }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.some(p => p.title) && (
        <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: colors.muted }}>Selected Work</h2>
          {data.projects.filter(p => p.title).map(project => (
            <div key={project.id} className="group cursor-pointer">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-sm">{project.title}</h3>
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity" style={{ color: colors.primary }} />
              </div>
              {project.description && (
                <p className="text-xs mt-1" style={{ color: colors.muted }}>{project.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
