'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(()=>setMounted(true),[]);
  if(!mounted) return null;
  return (
    <button className='px-3 py-1 rounded border border-white/6' onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
      {theme==='dark' ? 'Light' : 'Dark'}
    </button>
  );
}
