import "./globals.css";
import Providers from "@components/store/Providers"; // redux provider

export const metadata = {
  title: "My E-commerce",
  description: "Next.js ecommerce app with admin panel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-gray-50">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
