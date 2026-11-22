import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-inter",
});
const bebasNeue = Bebas_Neue({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata = {
  title: "Hubert Śleszyński - Portfolio",
  description:
    "Portfolio of Hubert Śleszyński",
  metadataBase: new URL("https://hrs-dev.netlify.app"),
  openGraph: {
    title: "Hubert Śleszyński - Portfolio",
    description: "Full-stack web applications, selected projects, and experience.",
    url: "https://hrs-dev.netlify.app/",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased ${inter.variable} ${bebasNeue.variable}`}>
        {children}
      </body>
    </html>
  );
}
