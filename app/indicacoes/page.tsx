import { ReferralTicket } from '@/components/referral/referral-ticket';

// TODO: substituir por chamada real à API
async function getReferralData(userId: string) {
  return {
    referralUrl: `https://rocketseat.com.br/eventos/nlw/${userId}`,
    stats: {
      total: 25,
      confirmed: 25,
      position: 3,
    },
  };
}

interface PageProps {
  params: Promise<{ userId?: string }>;
}

export default async function ReferralPage({ params }: PageProps) {
  const { userId = 'fulano-12783' } = await params;
  const data = await getReferralData(userId);

  return (
    <ReferralTicket
      referralUrl={data.referralUrl}
      stats={data.stats}
    />
  );
}
