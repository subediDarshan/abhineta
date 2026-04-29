import { motion } from 'framer-motion';

const colors = {
  angry: '#EF4444',
  happy: '#F59E0B',
  sad: '#3B82F6',
  fearful: '#8B5CF6',
  disgusted: '#10B981',
  surprised: '#F97316',
  neutral: '#6B7280'
};

const verdictMeta = {
  strong_match: { icon: '✅', label: 'Strong Match', className: 'bg-emerald-500/20 text-emerald-300' },
  partial_match: { icon: '⚠️', label: 'Partial Match', className: 'bg-amber-500/20 text-amber-300' },
  poor_match: { icon: '❌', label: 'Poor Match', className: 'bg-red-500/20 text-red-300' }
};

export default function EmotionResult({ result }) {
  if (!result) {
    return null;
  }

  const verdict = verdictMeta[result.verdict] || verdictMeta.partial_match;

  return (
    <div className="panel mt-4 border border-gold/20 p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Film Frame Analysis</p>
          <h3 className="font-display text-2xl text-white">AI Audition Result</h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm ${verdict.className}`}>
          {verdict.icon} {verdict.label}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_160px]">
        <div className="space-y-3">
          {Object.entries(result.emotionBreakdown || {}).map(([emotion, value]) => (
            <div
              key={emotion}
              className={`rounded-2xl border p-3 ${emotion === result.dominantEmotion ? 'border-gold/40 bg-white/5 shadow-spotlight' : 'border-white/10 bg-white/[0.03]'}`}
            >
              <div className="mb-2 flex items-center justify-between text-sm capitalize text-white/80">
                <span>{emotion}</span>
                <span>{value}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.8 }}
                  className="h-2 rounded-full"
                  style={{ backgroundColor: colors[emotion] }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-gold/20 bg-gold/5 p-6 text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-gold text-center shadow-spotlight">
            <div>
              <p className="font-display text-3xl text-gold">{result.matchScore}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Match</p>
            </div>
          </div>
          <p className="text-sm text-white/70">Dominant emotion: <span className="capitalize text-white">{result.dominantEmotion}</span></p>
        </div>
      </div>
    </div>
  );
}
