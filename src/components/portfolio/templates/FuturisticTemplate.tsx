import { PortfolioData } from '@/types/portfolio';
import { Github, Linkedin, Twitter, Globe, Zap, Code2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } } };

export default function FuturisticTemplate({ data, colors }: { data: PortfolioData; colors: { primary: string; bg: string; card: string; text: string; muted: string } }) {
  return (
    <div className="min-h-full relative overflow-hidden" style={{ background: colors.bg, color: colors.text }}>
      {/* Futuristic grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(${colors.primary}40 1px, transparent 1px), linear-gradient(90deg, ${colors.primary}40 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      {/* Glowing orbs */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[100px] opacity-20" style={{ background: colors.primary }} />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full blur-[80px] opacity-10" style={{ background: colors.primary }} />

      <motion.div className="relative p-8 space-y-8" variants={container} initial="hidden" animate="show">
        {/* Hero */}
        <motion.div variants={item} className="relative">
          <div className="flex items-center gap-2 text-xs font-mono mb-4" style={{ color: colors.primary }}>
            <Zap className="w-3 h-3" />
            <span className="tracking-widest uppercase">Portfolio v3.0</span>
            <div className="flex-1 h-px ml-2" style={{ background: `linear-gradient(90deg, ${colors.primary}40, transparent)` }} />
          </div>

          <div className="flex items-center gap-6">
            {data.avatarUrl ? (
              <div className="relative">
                <img src={data.avatarUrl} alt={data.name} className="w-24 h-24 rounded-2xl object-cover" />
                <div className="absolute -inset-1 rounded-2xl -z-10 blur-sm" style={{ background: `linear-gradient(135deg, ${colors.primary}, transparent)` }} />
              </div>
            ) : (
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black"
                  style={{ background: `linear-gradient(135deg, ${colors.primary}30, ${colors.primary}05)`, color: colors.primary, border: `1px solid ${colors.primary}30` }}>
                  {data.name.charAt(0) || '?'}
                </div>
                <div className="absolute -inset-1 rounded-2xl -z-10 blur-md opacity-50" style={{ background: colors.primary }} />
              </div>
            )}
            <div>
              <h1 className="text-4xl font-black tracking-tight">{data.name || 'Your Name'}</h1>
              <p className="text-base font-mono mt-1 tracking-wide" style={{ color: colors.primary }}>{'> '}{data.role || 'Your Role'}</p>
            </div>
          </div>

          {data.bio && (
            <p className="text-sm leading-relaxed mt-4 max-w-lg pl-1 border-l-2" style={{ color: colors.muted, borderColor: `${colors.primary}30` }}>
              {data.bio}
            </p>
          )}
        </motion.div>

        {/* Skills */}
        {data.skills.length > 0 && (
          <motion.div variants={item} className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase" style={{ color: colors.primary }}>
              <Code2 className="w-3.5 h-3.5" />
              <span>Tech Stack</span>
            </div>
            <motion.div className="flex flex-wrap gap-2" variants={container} initial="hidden" animate="show">
              {data.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  variants={item}
                  className="px-3 py-1.5 text-xs font-mono rounded-lg backdrop-blur-sm transition-all duration-300 hover:scale-105"
                  style={{
                    background: `${colors.primary}10`,
                    color: colors.primary,
                    border: `1px solid ${colors.primary}25`,
                    boxShadow: `0 0 15px -5px ${colors.primary}20`,
                  }}
                  whileHover={{ boxShadow: `0 0 25px -5px ${colors.primary}40` }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Projects */}
        {data.projects.some(p => p.title) && (
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase" style={{ color: colors.primary }}>
              <Layers className="w-3.5 h-3.5" />
              <span>Projects</span>
            </div>
            <div className="grid gap-3">
              {data.projects.filter(p => p.title).map((project, i) => (
                <motion.div
                  key={project.id}
                  variants={item}
                  className="relative p-5 rounded-2xl cursor-pointer group overflow-hidden"
                  style={{ background: colors.card, border: `1px solid ${colors.primary}15` }}
                  whileHover={{
                    y: -4,
                    boxShadow: `0 20px 50px -15px ${colors.primary}25`,
                    borderColor: `${colors.primary}30`,
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${colors.primary}08, transparent 70%)` }} />

                  <div className="relative flex items-start gap-3">
                    <span className="text-xs font-mono mt-0.5 opacity-40" style={{ color: colors.primary }}>
                      [{String(i).padStart(2, '0')}]
                    </span>
                    <div>
                      <h3 className="font-bold text-sm group-hover:translate-x-1 transition-transform">{project.title}</h3>
                      {project.description && (
                        <p className="text-xs mt-1.5 leading-relaxed" style={{ color: colors.muted }}>{project.description}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Social */}
        {Object.values(data.social).some(Boolean) && (
          <motion.div variants={item} className="flex gap-2">
            {data.social.github && <FutureSocialBtn href={data.social.github} icon={Github} color={colors.primary} card={colors.card} />}
            {data.social.linkedin && <FutureSocialBtn href={data.social.linkedin} icon={Linkedin} color={colors.primary} card={colors.card} />}
            {data.social.twitter && <FutureSocialBtn href={data.social.twitter} icon={Twitter} color={colors.primary} card={colors.card} />}
            {data.social.website && <FutureSocialBtn href={data.social.website} icon={Globe} color={colors.primary} card={colors.card} />}
          </motion.div>
        )}

        {/* Footer line */}
        <motion.div variants={item} className="pt-4">
          <div className="h-px" style={{ background: `linear-gradient(90deg, ${colors.primary}30, transparent 50%)` }} />
          <p className="text-[10px] font-mono mt-3 opacity-30" style={{ color: colors.primary }}>
            Built with PortfolioAI
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function FutureSocialBtn({ href, icon: Icon, color, card }: { href: string; icon: React.ElementType; color: string; card: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-xl font-mono text-xs"
      style={{ background: card, color, border: `1px solid ${color}20` }}
      whileHover={{ scale: 1.1, boxShadow: `0 0 20px -5px ${color}40` }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      <Icon className="w-4 h-4" />
    </motion.a>
  );
}
