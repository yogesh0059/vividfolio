import { PortfolioData } from '@/types/portfolio';
import { Github, Linkedin, Twitter, Globe, Sparkles } from 'lucide-react';

export default function CreativeTemplate({ data, colors }: { data: PortfolioData; colors: { primary: string; bg: string; card: string; text: string; muted: string } }) {
  return (
    <div className="min-h-full" style={{ background: colors.bg, color: colors.text }}>
      {/* Hero Banner */}
      <div className="relative p-8 pb-12 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at 30% 20%, ${colors.primary}40 0%, transparent 60%),
                         radial-gradient(ellipse at 70% 80%, ${colors.primary}25 0%, transparent 60%)`,
          }}
        />
        <div className="relative space-y-4 animate-fade-up">
          <div className="flex items-center gap-2 text-xs font-medium" style={{ color: colors.primary }}>
            <Sparkles className="w-3.5 h-3.5" />
            Portfolio
          </div>
          <div className="flex items-end gap-6">
            {data.avatarUrl ? (
              <img
                src={data.avatarUrl}
                alt={data.name}
                className="w-28 h-28 rounded-3xl object-cover shadow-2xl"
                style={{ border: `3px solid ${colors.primary}40` }}
              />
            ) : (
              <div
                className="w-28 h-28 rounded-3xl flex items-center justify-center text-4xl font-black"
                style={{ background: `linear-gradient(135deg, ${colors.primary}30, ${colors.primary}10)`, color: colors.primary }}
              >
                {data.name.charAt(0) || '?'}
              </div>
            )}
            <div className="pb-2">
              <h1 className="text-4xl font-black tracking-tight leading-none">{data.name || 'Your Name'}</h1>
              <p className="text-base font-medium mt-2" style={{ color: colors.primary }}>{data.role || 'Your Role'}</p>
            </div>
          </div>
          {data.bio && <p className="text-sm leading-relaxed max-w-lg" style={{ color: colors.muted }}>{data.bio}</p>}
        </div>
      </div>

      <div className="p-8 pt-0 space-y-8">
        {/* Skills as pills */}
        {data.skills.length > 0 && (
          <div className="space-y-3 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-xs font-semibold rounded-full transition-transform hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}08)`,
                    color: colors.primary,
                    border: `1px solid ${colors.primary}25`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects as large cards */}
        {data.projects.some(p => p.title) && (
          <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>Featured Projects</h2>
            {data.projects.filter(p => p.title).map((project, i) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl transition-all duration-300 hover:translate-y-[-3px] group cursor-pointer relative overflow-hidden"
                style={{ background: colors.card, border: `1px solid ${colors.primary}12` }}
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-full"
                  style={{ background: colors.primary }}
                />
                <div className="pl-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono" style={{ color: colors.primary }}>0{i + 1}</span>
                    <h3 className="font-bold text-sm">{project.title}</h3>
                  </div>
                  {project.description && (
                    <p className="text-xs mt-2 leading-relaxed" style={{ color: colors.muted }}>{project.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Social */}
        {Object.values(data.social).some(Boolean) && (
          <div className="flex gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            {data.social.github && <SocialBtn href={data.social.github} icon={Github} label="GitHub" color={colors.primary} card={colors.card} />}
            {data.social.linkedin && <SocialBtn href={data.social.linkedin} icon={Linkedin} label="LinkedIn" color={colors.primary} card={colors.card} />}
            {data.social.twitter && <SocialBtn href={data.social.twitter} icon={Twitter} label="Twitter" color={colors.primary} card={colors.card} />}
            {data.social.website && <SocialBtn href={data.social.website} icon={Globe} label="Web" color={colors.primary} card={colors.card} />}
          </div>
        )}
      </div>
    </div>
  );
}

function SocialBtn({ href, icon: Icon, label, color, card }: { href: string; icon: React.ElementType; label: string; color: string; card: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all hover:scale-105"
      style={{ background: card, color, border: `1px solid ${color}20` }}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </a>
  );
}
