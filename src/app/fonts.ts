import { Archivo, Space_Grotesk } from 'next/font/google';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const fontVariables = `${archivo.variable} ${spaceGrotesk.variable}`;
