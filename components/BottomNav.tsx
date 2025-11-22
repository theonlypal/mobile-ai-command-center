'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Workflow, Folder, Settings } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/workflows', label: 'Workflows', icon: Workflow },
  { href: '/files', label: 'Files', icon: Folder },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/90 backdrop-blur safe-bottom">
      <div className="mx-auto flex max-w-xl items-center justify-around px-4 py-2">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
                active ? 'text-primary' : 'text-slate-500'
              }`}
            >
              <Icon size={22} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
