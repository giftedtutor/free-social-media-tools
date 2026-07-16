import { Noto_Sans_Math } from "next/font/google";

const notoSansMath = Noto_Sans_Math({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-noto-math",
});

export default function TextFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={notoSansMath.variable}>{children}</div>;
}
