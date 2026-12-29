import './globals.css';

export const metadata = {
  title: 'Scythe / Application Analyzer',
  description: 'Scythe application surface analyzer',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
