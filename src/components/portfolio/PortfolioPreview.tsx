import { PortfolioData } from '@/types/portfolio';
import ModernTemplate from './templates/ModernTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import FuturisticTemplate from './templates/FuturisticTemplate';
import { Download, Share2, Check } from 'lucide-react';
import { useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';

const THEME_HSL: Record<string, string> = {
  purple: '265, 90%, 65%',
  blue: '220, 90%, 60%',
  green: '160, 80%, 50%',
  orange: '25, 95%, 60%',
  pink: '330, 85%, 60%',
};

function getColors(data: PortfolioData) {
  const hsl = THEME_HSL[data.themeColor] || THEME_HSL.purple;
  const primary = `hsl(${hsl})`;
  if (data.isDark) {
    return { primary, bg: '#0a0a14', card: '#13132a', text: '#e8e8f0', muted: '#8888a8' };
  }
  return { primary, bg: '#f8f8fc', card: '#ffffff', text: '#1a1a2e', muted: '#6b6b8a' };
}

const TEMPLATES = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  futuristic: FuturisticTemplate,
};

export default function PortfolioPreview({ data }: { data: PortfolioData }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const colors = useMemo(() => getColors(data), [data.themeColor, data.isDark]);

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true, backgroundColor: colors.bg });
      const link = document.createElement('a');
      link.download = `${data.name || 'portfolio'}-portfolio.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Export failed', err);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Template = TEMPLATES[data.template] || ModernTemplate;

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border/50 backdrop-blur-xl bg-background/30">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(40, 90%, 60%)' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(140, 70%, 50%)' }} />
          <span className="ml-3 text-xs text-muted-foreground font-mono">preview.portfolio.dev</span>
        </div>
        <div className="flex gap-2">
          <motion.button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground transition-all backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {copied ? <Check className="w-3 h-3" /> : <Share2 className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Share'}
          </motion.button>
          <motion.button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/15 text-primary hover:bg-primary/25 transition-all backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-3 h-3" />
            Export
          </motion.button>
        </div>
      </div>

      {/* Preview */}
      <div className="flex-1 overflow-y-auto bg-background/50">
        <div ref={previewRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={data.template}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <Template data={data} colors={colors} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
