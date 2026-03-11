import '../styles/globals.css';
import Sidebar from '../components/Sidebar';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Arcana — Personal Knowledge Base',
  description: 'Your personal library of notebooks, books, and articles',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-64 min-h-screen">
            <div className="max-w-6xl mx-auto p-8">
              {children}
            </div>
          </main>
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#21262d',
              color: '#e6d9c7',
              border: '1px solid #30363d',
              fontFamily: 'var(--font-dm-sans)',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#c9a84c', secondary: '#0d1117' } },
            error: { iconTheme: { primary: '#f85149', secondary: '#0d1117' } },
          }}
        />
      </body>
    </html>
  );
}
