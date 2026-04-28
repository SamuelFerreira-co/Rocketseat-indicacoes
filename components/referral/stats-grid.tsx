interface ReferralStats {
  total: number;
  confirmed: number;
  position: number;
}

interface StatsGridProps {
  stats: ReferralStats;
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="space-y-4 border-t border-[#7c7c8a] pt-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-[1.2px] text-[#c4c4cc] uppercase">
          Minhas indicações
        </p>
        <p className="text-sm text-[#8d8d99]">Atualizado agora</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col items-center justify-center gap-2 p-[14px] bg-[#121214] border border-[#323238] rounded-[2px]">
          <p className="text-xs font-semibold tracking-[1.2px] text-[#7c7c8a] uppercase">
            Indicações
          </p>
          <p className="text-xl font-medium leading-[30px] text-[#8d8d99]">{stats.total}</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 p-[14px] bg-[#121214] border border-[#323238] rounded-[2px]">
          <p className="text-xs font-semibold tracking-[1.2px] text-[#7c7c8a] uppercase">
            Confirmadas
          </p>
          <p className="text-xl font-medium leading-[30px] text-[#b585fb]">{stats.confirmed}</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 p-[14px] bg-[#121214] border border-[#323238] rounded-[2px]">
          <p className="text-xs font-semibold tracking-[1.2px] text-[#7c7c8a] uppercase">
            Posição
          </p>
          <p className="text-xl font-medium leading-[30px] text-[#ffcd1e]">#{stats.position}</p>
        </div>
      </div>
    </div>
  );
}
