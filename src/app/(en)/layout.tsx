import '../globals.css';
import { Document } from '@/components/document';
import { buildMetadata } from '@/content/metadata';

export const metadata = buildMetadata('en');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
