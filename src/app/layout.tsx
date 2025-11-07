import '../styles/globals.css';
import ThemeProvider from '../components/ThemeProvider';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnalyticsTracker from '../components/AnalyticsTracker';

export const metadata = {
  title: "Anuj Bhardwaj | Portfolio",
  description: "Official portfolio of Anuj Bhardwaj — AI Intern, Developer & Tech Enthusiast.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <AnalyticsTracker />
        </ThemeProvider>
      </body>
    </html>
  );
}
