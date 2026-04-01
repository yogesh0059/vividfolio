import { PortfolioData } from '@/types/portfolio';
import { Github, Linkedin, Twitter, Globe, ExternalLink } from 'lucide-react';

export default function ModernTemplate({ data, colors }: { data: PortfolioData; colors: { primary: string; bg: string; card: string; text: string; muted: string } }) {
  return (
    <div className="min-h-full p-8 space-y-8" style={{ background: colors.bg, color: colors.text }}>
      {/* Hero */}
      <div className="text-center space-y-4 animate-fade-up">
        {data.avatarUrl && (
          <img
            src={data.avatarUrl}
            alt={data.name}
            className="w-24 h-24 rounded-full mx-auto object-cover ring-4 ring-offset-4"
            style={{ boxShadow: `0 0 0 4px ${colors.bg}, 0 0 0 8px ${colors.primary}` }}
          />
        )}
        {!data.avatarUrl && (
          <div
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-3xl font-bold"
            style={{ background: `${colors.primary}22`, color: colors.primary }}
          >
            {data.name.charAt(0) || '?'}
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{data.name || 'Your Name'}</h1>
          <p className="text-lg font-medium mt-1" style={{ color: colors.primary }}>{data.role || 'Your Role'}</p>
        </div>
        {data.bio && <p className="max-w-md mx-auto text-sm leading-relaxed" style={{ color: colors.muted }}>{data.bio}</p>}
      </div>

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="space-y-3 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.muted }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1.5 text-xs font-medium rounded-lg transition-transform hover:scale-105"
                style={{ background: `${colors.primary}18`, color: colors.primary, border: `1px solid ${colors.primary}30` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.some(p => p.title) && (
        <div className="space-y-3 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.muted }}>Projects</h2>
          <div className="grid gap-3">
            {data.projects.filter(p => p.title).map(project => (
              <div
                key={project.id}
                className="p-4 rounded-xl transition-all duration-200 hover:translate-y-[-2px] group"
                style={{ background: colors.card, border: `1px solid ${colors.primary}15` }}
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-sm">{project.title}</h3>
                  <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" />
                </div>
                {project.description && (
                  <p className="text-xs mt-1.5 leading-relaxed" style={{ color: colors.muted }}>{project.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social */}
      {Object.values(data.social).some(Boolean) && (
        <div className="flex justify-center gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          {data.social.github && <SocialIcon href={data.social.github} icon={Github} color={colors.primary} />}
          {data.social.linkedin && <SocialIcon href={data.social.linkedin} icon={Linkedin} color={colors.primary} />}
          {data.social.twitter && <SocialIcon href={data.social.twitter} icon={Twitter} color={colors.primary} />}
          {data.social.website && <SocialIcon href={data.social.website} icon={Globe} color={colors.primary} />}
        </div>
      )}
    </div>
  );
}

function SocialIcon({ href, icon: Icon, color }: { href: string; icon: React.ElementType; color: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2.5 rounded-xl transition-all duration-200 hover:scale-110"
      style={{ background: `${color}15`, color }}
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}
