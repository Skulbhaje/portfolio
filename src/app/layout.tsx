import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@/styles/globals.css";
import Shell from "@/components/shell";
export const metadata: Metadata = {
  title: {
    default: "Shailendra Kulbhaje · Senior Software Engineer",
    template: "%s · Shailendra Kulbhaje",
  },
  description:
    "Senior frontend engineer in Pune, India. 9+ years of experience in enterprise applications, fintech, microfrontend architecture and team delivery.",
  applicationName: "Shailendra.dev",
  openGraph: {
    title: "Shailendra Kulbhaje — Engineering Portfolio",
    description:
      "Frontend architecture, enterprise delivery, selected projects and an interactive engineering lab.",
    type: "website",
  },
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
};
const boot = `try{const p=JSON.parse(localStorage.getItem('sk-prefs-v1')||'{}');const t=p.theme||'system';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'plum':'lavender'):t;for(const [k,v] of Object.entries(p)){if(['font','underline','spacing','cursor','size','contrast','motion'].includes(k))document.documentElement.dataset[k==='font'?'readable':k]=String(v)}}catch{}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
