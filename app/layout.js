import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import Navbar from "@/components/Navbar";

export const metadata = { title: "ShopEase - Winter Cloth & Loshon", description: "Winter cloth and loshon online shop" };

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>
        <StoreProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="footer">© 2026 ShopEase</footer>
        </StoreProvider>
      </body>
    </html>
  );
}
