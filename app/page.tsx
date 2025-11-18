'use client';

import './index.css';
import dynamic from 'next/dynamic';

// Dynamically import the App component with SSR disabled
const App = dynamic(() => import('../src/App'), { ssr: false });

export default function Page() {
  return <App />;
}
