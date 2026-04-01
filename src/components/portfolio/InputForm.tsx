import { PortfolioData } from '@/types/portfolio';
import { User, Briefcase, FileText, Code, FolderOpen, Link, Image, Palette, Layout, Plus, X, RotateCcw } from 'lucide-react';
import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  data: PortfolioData;
  updateField: <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => void;
  addProject: () => void;
  updateProject: (id: string, field: 'title' | 'description', value: string) => void;
  removeProject: (id: string) => void;
  resetData: () => void;
}

const themeColors = [
  { id: 'purple' as const, label: 'Purple', hsl: '265 90% 65%' },
  { id: 'blue' as const, label: 'Blue', hsl: '220 90% 60%' },
  { id: 'green' as const, label: 'Green', hsl: '160 80% 50%' },
  { id: 'orange' as const, label: 'Orange', hsl: '25 95% 60%' },
  { id: 'pink' as const, label: 'Pink', hsl: '330 85% 60%' },
];

const templates = [
  { id: 'modern' as const, label: 'Modern', desc: 'Clean & bold' },
  { id: 'minimal' as const, label: 'Minimal', desc: 'Simple & elegant' },
  { id: 'creative' as const, label: 'Creative', desc: 'Unique & expressive' },
  { id: 'futuristic' as const, label: 'Futuristic', desc: '3D & neon' },
];

function Section({ icon: Icon, title, children, delay = 0 }: { icon: React.ElementType; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      className="space-y-3"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
    >
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground/80 uppercase tracking-wider">
        <Icon className="w-4 h-4 text-primary" />
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      className="glass-input w-full px-4 py-2.5 text-sm"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

export default function InputForm({ data, updateField, addProject, updateProject, removeProject, resetData }: Props) {
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updateField('avatarUrl', reader.result as string);
      reader.readAsDataURL(file);
    }
  }, [updateField]);

  const handleSkillsChange = useCallback((value: string) => {
    const skills = value.split(',').map(s => s.trim()).filter(Boolean);
    updateField('skills', skills);
  }, [updateField]);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 scrollbar-thin">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h2 className="text-xl font-bold gradient-text">Portfolio Builder</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Fill in your details to preview live</p>
        </div>
        <motion.button
          onClick={resetData}
          className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200"
          title="Reset to defaults"
          whileHover={{ rotate: -90, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <RotateCcw className="w-4 h-4" />
        </motion.button>
      </motion.div>

      {/* Avatar */}
      <Section icon={Image} title="Profile Photo" delay={0.05}>
        <label className="flex items-center gap-3 cursor-pointer group">
          <motion.div
            className="w-16 h-16 rounded-2xl border-2 border-dashed border-glass-border group-hover:border-primary/50 transition-colors overflow-hidden flex items-center justify-center bg-secondary/30"
            whileHover={{ scale: 1.05 }}
          >
            {data.avatarUrl ? (
              <img src={data.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <Image className="w-6 h-6 text-muted-foreground" />
            )}
          </motion.div>
          <div className="text-sm">
            <p className="text-foreground/80 font-medium">Upload photo</p>
            <p className="text-xs text-muted-foreground">JPG, PNG up to 5MB</p>
          </div>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>
      </Section>

      {/* Personal Info */}
      <Section icon={User} title="Personal Info" delay={0.1}>
        <Input value={data.name} onChange={v => updateField('name', v)} placeholder="Your name" />
        <Input value={data.role} onChange={v => updateField('role', v)} placeholder="Your role (e.g. Full-Stack Developer)" />
      </Section>

      {/* Bio */}
      <Section icon={FileText} title="Bio" delay={0.15}>
        <textarea
          className="glass-input w-full px-4 py-2.5 text-sm min-h-[80px] resize-none"
          value={data.bio}
          onChange={e => updateField('bio', e.target.value)}
          placeholder="Tell the world about yourself..."
        />
      </Section>

      {/* Skills */}
      <Section icon={Code} title="Skills" delay={0.2}>
        <Input
          value={data.skills.join(', ')}
          onChange={handleSkillsChange}
          placeholder="React, TypeScript, Node.js..."
        />
        {data.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <AnimatePresence>
              {data.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-primary/15 text-primary border border-primary/20"
                >
                  {skill}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        )}
      </Section>

      {/* Projects */}
      <Section icon={FolderOpen} title="Projects" delay={0.25}>
        <div className="space-y-3">
          <AnimatePresence>
            {data.projects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-3 space-y-2 relative group"
              >
                <motion.button
                  onClick={() => removeProject(project.id)}
                  className="absolute top-2 right-2 p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
                <input
                  className="glass-input w-full px-3 py-2 text-sm font-medium"
                  value={project.title}
                  onChange={e => updateProject(project.id, 'title', e.target.value)}
                  placeholder="Project title"
                />
                <textarea
                  className="glass-input w-full px-3 py-2 text-xs min-h-[50px] resize-none"
                  value={project.description}
                  onChange={e => updateProject(project.id, 'description', e.target.value)}
                  placeholder="Brief description..."
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <motion.button
          onClick={addProject}
          className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-medium rounded-xl border border-dashed border-glass-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus className="w-4 h-4" />
          Add Project
        </motion.button>
      </Section>

      {/* Social Links */}
      <Section icon={Link} title="Social Links" delay={0.3}>
        <Input value={data.social.github} onChange={v => updateField('social', { ...data.social, github: v })} placeholder="GitHub URL" />
        <Input value={data.social.linkedin} onChange={v => updateField('social', { ...data.social, linkedin: v })} placeholder="LinkedIn URL" />
        <Input value={data.social.twitter} onChange={v => updateField('social', { ...data.social, twitter: v })} placeholder="Twitter / X URL" />
        <Input value={data.social.website} onChange={v => updateField('social', { ...data.social, website: v })} placeholder="Personal website URL" />
      </Section>

      {/* Theme */}
      <Section icon={Palette} title="Theme Color" delay={0.35}>
        <div className="flex gap-2">
          {themeColors.map(c => (
            <motion.button
              key={c.id}
              onClick={() => updateField('themeColor', c.id)}
              className={`w-9 h-9 rounded-xl transition-all duration-200 ${data.themeColor === c.id ? 'ring-2 ring-offset-2 ring-offset-background scale-110' : ''}`}
              style={{ background: `hsl(${c.hsl})` }}
              title={c.label}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            />
          ))}
        </div>
        <motion.button
          onClick={() => updateField('isDark', !data.isDark)}
          className="glass-input px-4 py-2 text-sm w-full text-left flex items-center justify-between"
          whileTap={{ scale: 0.99 }}
        >
          <span>{data.isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
          <div className={`w-10 h-5 rounded-full transition-colors ${data.isDark ? 'bg-primary' : 'bg-muted-foreground/30'} relative`}>
            <motion.div
              className="w-4 h-4 rounded-full bg-foreground absolute top-0.5"
              animate={{ x: data.isDark ? 20 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </div>
        </motion.button>
      </Section>

      {/* Template */}
      <Section icon={Layout} title="Template" delay={0.4}>
        <div className="grid grid-cols-2 gap-2">
          {templates.map(t => (
            <motion.button
              key={t.id}
              onClick={() => updateField('template', t.id)}
              className={`p-3 rounded-xl text-center transition-all duration-200 ${
                data.template === t.id
                  ? 'bg-primary/15 border border-primary/40 text-primary'
                  : 'bg-secondary/30 border border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <p className="text-xs font-semibold">{t.label}</p>
              <p className="text-[10px] mt-0.5 opacity-70">{t.desc}</p>
            </motion.button>
          ))}
        </div>
      </Section>
    </div>
  );
}
