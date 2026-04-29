const statusStyles = {
  pending: 'bg-white/10 text-white/75',
  shortlisted: 'bg-gold/20 text-gold',
  rejected: 'bg-crimson/20 text-crimson',
  audition_invited: 'bg-sky-500/20 text-sky-300',
  selected: 'bg-emerald-500/20 text-emerald-300'
};

export default function ApplicationCard({ application, onAudition }) {
  const role = application.role || {};
  const companyName = role.productionHouse?.productionProfile?.companyName || role.productionHouse?.name;

  return (
    <div className="panel p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">{role.projectName}</p>
          <h3 className="font-display text-2xl text-white">{role.title}</h3>
          <p className="mt-2 text-sm text-white/60">{companyName}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${statusStyles[application.status]}`}>
            {application.status.replace('_', ' ')}
          </span>
          {application.status === 'audition_invited' && (
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onAudition?.(application);
              }}
              className="relative z-10 cursor-pointer rounded-2xl border border-gold/30 px-4 py-2 text-sm text-gold transition hover:bg-gold/10"
            >
              Submit Audition Video
            </button>
          )}
        </div>
      </div>

      {application.coverNote && <p className="mt-4 text-sm leading-7 text-white/70">{application.coverNote}</p>}
    </div>
  );
}
