import Image from 'next/image';
import { RankingTable } from './ranking-table';
import { ShareUrl } from './share-url';
import { SocialShareButtons } from './social-share-buttons';
import { StatsGrid } from './stats-grid';

interface ReferralStats {
  total: number;
  confirmed: number;
  position: number;
}

interface ReferralTicketProps {
  referralUrl: string;
  stats: ReferralStats;
}

export function ReferralTicket({ referralUrl, stats }: ReferralTicketProps) {
  return (
    <section className="relative overflow-hidden flex items-center justify-center min-h-screen bg-[#09090b] py-[104px]">
        {/* Background */}
      <Image src="/Background-obg.png"
        alt="Imagem de Planetas Rocketseat"
        fill
        className="object-cover z-0"
        priority
      />
      <div className="z-10 w-full max-w-[1216px] px-4 flex items-start justify-between gap-12">
        {/* Left Column */}
        <div className="flex flex-col gap-8 w-full max-w-[592px]">
          {/* Logo */}
          <div className="h-12">
            <Image
              src="/logo-esq.png"
              alt="Aniversário Rocketseat"
              width={238}
              height={48}
              priority
            />
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-bold tracking-[1.6px] text-[#8d8d99] uppercase">
              Programa de indicações
            </p>
            <h1
              className="font-medium text-white leading-[1.2]"
              style={{ fontSize: 36, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Convide devs para o NLW
              <br />
              e concorra a prêmios
            </h1>
          </div>

          {/* Share */}
          <div className="flex flex-col gap-6">
            <ShareUrl url={referralUrl} />
            <SocialShareButtons referralUrl={referralUrl} />
          </div>

          {/* Stats */}
          <StatsGrid stats={stats} />
        </div>

        {/* Right Column — ranking */}
        <div className="hidden lg:flex justify-end w-[488px]">
          <RankingTable />
        </div>
      </div>
    </section>
  );
}
