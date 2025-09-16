export const metadata = {
  title: "Fire Control Consultores | Prevención de Incendios en Chile",
  description:
    "Evaluación de riesgos, carga de combustible, diseño y medición de redes húmedas, protecciones activas y capacitaciones. Cumplimiento normativo en Chile.",
  openGraph: {
    title: "Fire Control Consultores",
    description:
      "Prevención de incendios y asesoría técnica en Chile.",
    type: "website",
  },
};

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
