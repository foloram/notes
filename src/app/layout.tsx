// import { Metadata } from "next";
// import { Inter, Instrument_Serif } from "next/font/google";

// import "../globals.css";

// const inter = Inter({
//   variable: "--font-inter",
//   subsets: ["latin"],
// });

// const instrumentSerif = Instrument_Serif({
//   variable: "--font-instrument-serif",
//   subsets: ["latin"],
//   weight: "400",
// });

// export const metadata: Metadata = {
//   title: "Note Lab",
//   description: "Your notes workspace",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{ children: React.ReactNode }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${inter.variable} ${instrumentSerif.variable}  h-dvh overflow-hidden`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }

import { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";

import "../globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Note Lab",
  description: "Your notes workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${instrumentSerif.variable} h-dvh overflow-hidden`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
