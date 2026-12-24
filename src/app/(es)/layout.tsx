import '../globals.css';
import { Document } from '@/components/document';
import { buildMetadata } from '@/content/metadata';

export const metadata = buildMetadata('es');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="es">{children}</Document>;
}
