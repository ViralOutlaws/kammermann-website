import type { Metadata } from 'next';
import UeberMich from '@/components/UeberMich';

export const metadata: Metadata = {
  title: 'Über mich – Jörg Kammermann',
};

export default function UeberMichPage() {
  return <UeberMich />;
}