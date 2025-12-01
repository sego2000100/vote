import { useState } from 'react';
import { nominations, Nomination, Employee } from '@/data/employees';
import { useVoteStore } from '@/lib/voteStore';
import { useToast } from '@/hooks/use-toast';
import bgImage from '@assets/generated_images/luxury_crystal_background_with_deep_sapphire_and_amethyst_gradients.png';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Diamond, Check, Trophy, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

// Sub-component: Nomination Card
function NominationCard({ nomination, onClick, hasVoted }: { nomination: Nomination; onClick: () => void; hasVoted: boolean }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "cursor-pointer group relative overflow-hidden rounded-2xl p-8 h-64 flex flex-col justify-between transition-all duration-300",
        "border border-white/40 shadow-lg backdrop-blur-md",
        hasVoted ? "bg-white/10 ring-2 ring-success/50" : "bg-white/20 hover:bg-white/30"
      )}
    >
      {/* Gradient Background */}
      <div className={cn(
        "absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-br",
        nomination.gemColor
      )} />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className={cn(
            "p-3 rounded-xl backdrop-blur-md shadow-inner", 
            hasVoted ? "bg-success/20 text-success" : "bg-white/20 text-primary"
          )}>
            {hasVoted ? <Check className="w-8 h-8" /> : <Trophy className="w-8 h-8" />}
          </div>
          <div className="text-5xl opacity-10 font-serif font-bold text-white">
            {nomination.id.replace('n', '')}
          </div>
        </div>
        
        <h3 className="text-2xl font-serif font-bold text-primary mb-2 group-hover:text-white transition-colors">
          {nomination.title}
        </h3>
        <p className="text-sm text-muted-foreground font-medium group-hover:text-white/80 transition-colors line-clamp-2">
          {nomination.description}
        </p>
      </div>

      {/* Status Indicator */}
      <div className="relative z-10 mt-auto pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
        {hasVoted ? (
          <span className="text-success flex items-center gap-1">
            <Check className="w-3 h-3" /> Голос учтен
          </span>
        ) : (
          <span className="text-accent group-hover:text-white flex items-center gap-1">
            Выбрать номинацию <ChevronLeft className="w-3 h-3 rotate-180" />
          </span>
        )}
      </div>
    </motion.div>
  );
}

// Sub-component: Candidate Card
function CandidateCard({ candidate, onVote, isSelected, hasVotedInNomination }: { candidate: Employee; onVote: () => void; isSelected: boolean; hasVotedInNomination: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "group relative flex flex-col items-center p-6 crystal-card rounded-xl transition-all duration-300",
        isSelected ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : hasVotedInNomination ? "opacity-50 grayscale-[0.5]" : "hover:scale-[1.02]"
      )}
    >
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-secondary/20 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 rounded-full border-4 border-white/50 shadow-lg overflow-hidden">
             <img 
               src={candidate.image} 
               alt={candidate.name}
               className="w-full h-full object-cover"
             />
          </div>
          {isSelected && (
            <div className="absolute -right-2 -bottom-2 bg-accent text-white p-2 rounded-full shadow-lg animate-in zoom-in">
              <Check className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>

      <div className="text-center space-y-1 mb-6 relative z-10">
        <h3 className="text-lg font-serif font-bold text-primary">
          {candidate.name}
        </h3>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {candidate.role}
        </p>
      </div>

      <button
        onClick={onVote}
        disabled={hasVotedInNomination}
        className={cn(
          "w-full py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2",
          isSelected
            ? "bg-accent text-white cursor-default shadow-md"
            : hasVotedInNomination
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-white text-primary hover:bg-primary hover:text-white border border-primary/20 shadow-sm"
        )}
      >
        {isSelected ? "Выбрано" : hasVotedInNomination ? "Голос принят" : "Голосовать"}
      </button>
    </motion.div>
  );
}

export default function VotingPage() {
  const [selectedNominationId, setSelectedNominationId] = useState<string | null>(null);
  const { castVote, hasVotedIn, getVotedCandidateId, hasToken, token } = useVoteStore();
  const { toast } = useToast();

  // Demo function to simulate link generation
  const generateLink = () => {
    const randomToken = Math.random().toString(36).substring(2, 8);
    const url = `${window.location.origin}/?token=${randomToken}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Ссылка скопирована!",
      description: `Персональная ссылка: ${url}`,
      className: "bg-primary text-primary-foreground border-none",
    });
  };

  if (!hasToken) {
    return (
      <div className="min-h-screen w-full bg-background relative overflow-hidden flex items-center justify-center p-4">
         {/* Background Image */}
         <div 
          className="fixed inset-0 z-0 opacity-30"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90 pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-md w-full glass-panel p-8 rounded-2xl text-center shadow-2xl border border-white/40"
        >
          <div className="mb-6 flex justify-center">
            <div className="p-4 rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
              <Lock className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-4">Панель Администратора</h1>
          <p className="text-muted-foreground mb-8">
            Голосование доступно только по персональным ссылкам. Вы можете сгенерировать их ниже для рассылки сотрудникам.
          </p>
          
          <div className="pt-6 border-t border-border/50 space-y-4">
            <div className="bg-white/50 p-4 rounded-lg border border-white/60 text-left">
               <p className="text-xs font-bold text-primary mb-2 uppercase">Пример вашей ссылки:</p>
               <code className="block bg-slate-900 text-green-400 p-2 rounded text-xs break-all mb-2">
                 {window.location.origin}/?token=director_access
               </code>
               <p className="text-[10px] text-muted-foreground leading-tight">
                 * В этом прототипе проверка происходит через браузер. Для реальной защиты от повторного голосования с разных устройств потребуется подключение Базы Данных.
               </p>
            </div>

            <button 
              onClick={generateLink}
              className="w-full py-3 px-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              <Diamond className="w-4 h-4" />
              Сгенерировать новую ссылку
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const activeNomination = nominations.find(n => n.id === selectedNominationId);

  const handleVote = (candidateId: string) => {
    if (!selectedNominationId) return;
    
    if (hasVotedIn(selectedNominationId)) {
      toast({
        title: "Лимит голосов исчерпан",
        description: "Вы уже проголосовали в этой категории.",
        variant: "destructive",
      });
      return;
    }

    const success = castVote(selectedNominationId, candidateId);
    if (success) {
      toast({
        title: "Голос принят",
        description: `Ваш голос учтен в номинации "${activeNomination?.title}"`,
        className: "bg-primary text-primary-foreground border-none",
      });
    }
  };

  return (
    <div className="min-h-screen w-full bg-background relative overflow-x-hidden font-sans selection:bg-accent selection:text-white">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary drop-shadow-sm tracking-tight">
            Элементы <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">успеха!</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Признание совершенства в каждой грани нашей организации.
          </p>
          <div className="text-xs text-muted-foreground bg-white/50 inline-block px-3 py-1 rounded-full border border-white/40">
            Ваш код доступа: <span className="font-mono font-bold">{token}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!selectedNominationId ? (
            /* Nominations Grid View */
            <motion.div
              key="nominations-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full pb-20"
            >
              {nominations.map((nomination, index) => (
                <motion.div
                  key={nomination.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <NominationCard 
                    nomination={nomination} 
                    onClick={() => setSelectedNominationId(nomination.id)}
                    hasVoted={hasVotedIn(nomination.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Candidates View */
            <motion.div
              key="candidates-view"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="max-w-5xl mx-auto w-full"
            >
              {/* Navigation Header */}
              <div className="flex items-center gap-4 mb-8">
                <button 
                  onClick={() => setSelectedNominationId(null)}
                  className="p-2 rounded-full bg-white/50 hover:bg-white transition-colors text-primary"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                    {activeNomination?.title}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Выберите одного кандидата из номинантов ниже
                  </p>
                </div>
              </div>

              {/* Candidates Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                {activeNomination?.candidates.map((candidate) => {
                  const votedId = getVotedCandidateId(activeNomination.id);
                  const isSelected = votedId === candidate.id;
                  const hasVoted = !!votedId;

                  return (
                    <CandidateCard
                      key={candidate.id}
                      candidate={candidate}
                      onVote={() => handleVote(candidate.id)}
                      isSelected={isSelected}
                      hasVotedInNomination={hasVoted}
                    />
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
