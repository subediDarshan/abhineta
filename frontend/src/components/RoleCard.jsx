import { motion } from 'framer-motion';

const roleTypeColors = {
  villain: 'bg-crimson/20 text-crimson border-crimson/30',
  hero: 'bg-gold/20 text-gold border-gold/30',
  romantic: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
  comedian: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
  action: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
  supporting: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
  elderly: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
  child: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
  other: 'bg-white/10 text-white/70 border-white/10'
};

const daysLeft = (deadline) => {
  if (!deadline) {
    return 'No deadline';
  }

  const diff = Math.ceil((new Date(deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? `${diff} days left` : 'Closing soon';
};

export default function RoleCard({ role, onApply, actionLabel = 'Apply' }) {
  const companyName = role.productionHouse?.productionProfile?.companyName || role.productionHouse?.name;

  return (
    <motion.article
      whileHover={{ scale: 1.02, y: -4 }}
      className="panel overflow-hidden border-t-4 border-t-gold p-6"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">{role.projectName}</p>
          <h3 className="mt-2 font-display text-2xl text-white">{role.title}</h3>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase ${roleTypeColors[role.roleType] || roleTypeColors.other}`}>
          {role.roleType}
        </span>
      </div>

      <div className="space-y-2 text-sm text-white/65">
        <p>{companyName}</p>
        <p>{role.location}</p>
        <p>{daysLeft(role.deadline)}</p>
      </div>

      <p className="mt-4 line-clamp-3 text-sm text-white/70">{role.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {(role.requirements?.languages || []).slice(0, 3).map((language) => (
          <span key={language} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/65">
            {language}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onApply?.(role)}
        className="mt-6 w-full rounded-2xl bg-gold px-4 py-3 text-sm font-semibold text-film-black transition hover:bg-gold-light"
      >
        {actionLabel}
      </button>
    </motion.article>
  );
}
