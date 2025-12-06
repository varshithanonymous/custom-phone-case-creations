import './globals.css';
import Navbar from '@components/Navbar';

export const metadata = {
  title: 'Design Your Own Phone Case',
  description: 'Create personalized, eco-friendly phone cases with cutting-edge designs.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}