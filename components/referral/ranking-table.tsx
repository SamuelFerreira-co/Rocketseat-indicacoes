interface Participant {
  rank: number;
  username: string;
  score: number;
  isCurrentUser?: boolean;
  confirmedCount?: number;
  pendingCount?: number;
}

function getInitials(username: string): string {
  const parts = username.split(/[_\s]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return username.slice(0, 2).toUpperCase();
}

const participants: Participant[] = [
  { rank: 1, username: 'kaique_s', score: 52 },
  { rank: 2, username: 'mariana_r', score: 38 },
  { rank: 3, username: 'fulano', score: 25 },
  { rank: 4, username: 'pedro_t', score: 19 },
  { rank: 5, username: 'ju_lima', score: 14 },
  { rank: 12, username: 'voce_aqui', score: 3, isCurrentUser: true, confirmedCount: 3, pendingCount: 1 },
];

const top7 = participants.filter((p) => p.rank <= 7);
const currentUser = participants.find((p) => p.isCurrentUser);

const podium = [top7[1], top7[0], top7[2]]; // 2nd, 1st, 3rd

const medalEmojis: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

const podiumHeights: Record<number, string> = { 1: 'h-[56px]', 2: 'h-[40px]', 3: 'h-[32px]' };

const avatarSizes: Record<number, string> = {
  1: 'w-14 h-14 text-base',
  2: 'w-11 h-11 text-sm',
  3: 'w-11 h-11 text-sm',
};

const avatarColors: Record<number, string> = {
  1: 'bg-linear-to-b from-violet-600 to-violet-950',
  2: 'bg-zinc-700',
  3: 'bg-zinc-700',
};

const avatarBorder: Record<number, string> = {
  1: 'border-violet-500',
  2: 'border-zinc-600',
  3: 'border-zinc-600',
};

const scoreColors: Record<number, string> = {
  1: 'text-violet-400',
  2: 'text-white',
  3: 'text-white',
};

const podiumColors: Record<number, string> = {
  1: 'bg-yellow-600/30', // ouro
  2: 'bg-zinc-600/30', // prata
  3: 'bg-yellow-950/50', // bronze
}

export function RankingTable() {
  return (
    <div className="w-full max-w-[380px] bg-zinc-900 border border-zinc-800 rounded-xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <span className="text-xs font-bold tracking-[1.4px] text-zinc-500 uppercase">
          Ranking de Indicações
        </span>
        <span className="flex items-center gap-1.5 text-xs text-green-500 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Ao vivo
        </span>
      </div>

      {/* Podium */}
      <div className="px-6 font-[family-name:var(--font-plus-jakarta)]">
        <div className="flex items-end justify-center gap-3">
          {podium.map((p) => (
            <div key={p.rank} className="flex flex-col items-center gap-2 flex-1">
              {/* Medal */}
              <span className="text-base leading-none">{medalEmojis[p.rank]}</span>

              {/* Avatar */}
              <div
                className={`${avatarSizes[p.rank]} ${avatarColors[p.rank]} 
                border ${avatarBorder[p.rank]} rounded-full flex items-center justify-center font-bold text-white`}
              >
                {getInitials(p.username)}
              </div>

              {/* Username */}
              <span className="text-[11px] text-zinc-400 mt-0.5">{p.username}</span>

              {/* Score */}
              <span className={`text-sm font-bold ${scoreColors[p.rank]}`}>{p.score}</span>

              {/* Podium base */}
              <div
                className={`w-full ${podiumHeights[p.rank]} ${podiumColors[p.rank]} rounded-t-md mt-1`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col flex-1 overflow-y-auto border-t border-zinc-800">
        {top7.map((p) => (
          <div
            key={p.rank}
            className={`flex items-center gap-3 px-6 py-4 ${
              p.isCurrentUser ? 'bg-indigo-950 border-y border-indigo-800' : ''
            }`}
          >
            {/* Rank number */}
            <span className="w-4 text-xs text-zinc-600 text-center shrink-0">{p.rank}</span>

            {/* Avatar */}
            <div
              className={`font-[family-name:var(--font-plus-jakarta)] w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${
                p.isCurrentUser ? 'bg-violet-700' : 'bg-zinc-700'
              }`}
            >
              {getInitials(p.username)}
            </div>

            {/* Info */}
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-medium text-white truncate">{p.username}</span>
              {p.isCurrentUser ? (
                <span className="text-[10px] text-zinc-500">
                  {p.confirmedCount} confirmadas · {p.pendingCount} em revisão
                </span>
              ) : null}
            </div>

            {/* Score + badge */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-sm font-bold ${p.isCurrentUser ? 'text-violet-400' : 'text-zinc-400'}`}
              >
                {p.score}
              </span>
              {p.isCurrentUser && (
                <span className="text-[10px] font-bold text-white bg-indigo-800 px-2 py-0.5 rounded">
                  VOCÊ
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Current user outside top 7 */}
      {currentUser && currentUser.rank > 7 && (
        <>
          <div className="flex items-center gap-3 px-6 py-3 bg-zinc-950/50 border-y border-zinc-800">
            <span className="w-4 text-xs text-zinc-600 text-center shrink-0">{currentUser.rank}</span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 bg-violet-700">
              {getInitials(currentUser.username)}
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-medium text-white truncate">{currentUser.username}</span>
              <span className="text-[10px] text-zinc-500">
                {currentUser.confirmedCount} confirmadas · {currentUser.pendingCount} em revisão
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm font-bold text-violet-400">{currentUser.score}</span>
              <span className="text-[10px] font-bold text-white bg-violet-600 px-2 py-1 rounded">
                VOCÊ
              </span>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-4">
        <span className="text-xs text-zinc-600">Atualizado agora</span>
        <span className="text-xs text-zinc-600">247 participantes</span>
      </div>
    </div>
  );
}
