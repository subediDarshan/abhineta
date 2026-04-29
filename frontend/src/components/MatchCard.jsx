import { motion } from 'framer-motion';

export default function MatchCard({ item, onApply }) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (item.score / 100) * circumference;
  const role = item.role;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="panel border-l-4 border-l-gold p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">{role.projectName}</p>
            <h3 className="font-display text-2xl text-white">{role.title}</h3>
            <p className="mt-2 text-sm text-white/60">{role.productionHouse?.productionProfile?.companyName || role.productionHouse?.name}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs uppercase text-gold">{role.roleType}</span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70">
              {role.requirements?.gender} | {role.requirements?.ageMin}-{role.requirements?.ageMax}
            </span>
          </div>

          <p className="text-sm text-white/60">Languages: {(role.requirements?.languages || []).join(', ') || 'Not specified'}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="relative h-20 w-20">
            <svg className="h-20 w-20 -rotate-90">
              <circle cx="40" cy="40" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
              <motion.circle
                cx="40"
                cy="40"
                r={radius}
                stroke="#D4AF37"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.9 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-display text-xl text-gold">{item.score}</div>
          </div>

          <button
            type="button"
            onClick={() => onApply?.(role)}
            className="rounded-2xl bg-gold px-4 py-2 text-sm font-semibold text-film-black transition hover:bg-gold-light"
          >
            Apply Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
