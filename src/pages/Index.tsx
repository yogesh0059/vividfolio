import { usePortfolio } from '@/hooks/usePortfolio';
import InputForm from '@/components/portfolio/InputForm';
import PortfolioPreview from '@/components/portfolio/PortfolioPreview';
import AnimatedBackground from '@/components/portfolio/AnimatedBackground';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Index = () => {
  const { data, updateField, addProject, updateProject, removeProject, resetData } = usePortfolio();

  return (
    <div className="h-screen flex flex-col gradient-bg relative overflow-hidden">
      <AnimatedBackground />

      {/* Top Bar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex items-center justify-between px-6 py-3 border-b border-border/30 backdrop-blur-xl bg-background/40"
      >
        <div className="flex items-center gap-2.5">
          <motion.div
            className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center glow-subtle"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
          </motion.div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-foreground">PortfolioAI</h1>
            <p className="text-[10px] text-muted-foreground">Build your portfolio in minutes</p>
          </div>
        </div>
        <motion.div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm"
          animate={{ boxShadow: ['0 0 10px -5px hsl(265, 90%, 65%, 0.3)', '0 0 20px -5px hsl(265, 90%, 65%, 0.5)', '0 0 10px -5px hsl(265, 90%, 65%, 0.3)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-medium text-primary">Live Preview</span>
        </motion.div>
      </motion.header>

      {/* Split Layout */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Left - Form */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="w-full lg:w-[420px] xl:w-[460px] border-r border-border/30 flex-shrink-0 backdrop-blur-xl bg-background/30"
        >
          <InputForm
            data={data}
            updateField={updateField}
            addProject={addProject}
            updateProject={updateProject}
            removeProject={removeProject}
            resetData={resetData}
          />
        </motion.div>

        {/* Right - Preview */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:flex flex-1 flex-col"
        >
          <PortfolioPreview data={data} />
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
