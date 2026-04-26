import "./globals.css"; // This imports your Tailwind styles

export const metadata = {
  title: "MFC Auctions | Buy Vehicles Online",
  description: "Participate in live vehicle auctions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}