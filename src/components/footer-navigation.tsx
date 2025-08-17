'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const navItem = [
  {
    id: 1,
    slug: '/',
    name: 'top',
  },
  {
    id: 2,
    slug: '/about',
    name: 'about',
  },
  {
    id: 3,
    slug: '/work',
    name: 'works',
  },
  {
    id: 4,
    slug: '/contact',
    name: 'contact',
  },
];

export default function FooterNavigation() {
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const highlightRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const highlight = highlightRef.current;
    const navItems = itemRefs.current;
    navItems.forEach((item) => {
      if (item) {
        item.dataset.color = '#333';
      }
    });

    const moveToElement = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      const nav = document.querySelector('nav')!;
      const navRect = nav.getBoundingClientRect();

      if (navRect && highlight) {
        highlight.style.transform = `translate(${rect.left - navRect.left}px, ${
          rect.top - navRect.top
        }px)`;
        highlight.style.width = `${rect.width}px`;
        highlight.style.height = `${rect.height}px`;
        highlight.style.backgroundColor = element.dataset.color || '';
        highlight.style.opacity = '1';
      }
    };

    const currentNavItem = () => {
      const currentNavItem = navItem.find((item) => item.slug === pathname);
      if (currentNavItem) {
        const currentIndex = navItem.indexOf(currentNavItem);
        const currentElement = navItems[currentIndex];
        if (!currentElement) return;

        if (currentElement) {
          moveToElement(currentElement);
        }
      }
    };

    currentNavItem();

    const handleClick = (e: MouseEvent) => {
      const clickedElement = e.target as HTMLElement;
      const targetElement = navItems.find(
        (item) => item && item.contains(clickedElement)
      );
      if (targetElement) {
        moveToElement(targetElement);
      }
    };

    const navElement = document.querySelector('nav');
    if (navElement) {
      navElement.addEventListener('click', handleClick);

      return () => {
        navElement.removeEventListener('click', handleClick);
      };
    }
  }, [pathname]);

  return (
    <>
      <footer className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full flex items-center justify-center">
        <nav className="relative mx-auto w-[80vw] h-auto md:w-auto">
          <ul className="flex justify-center items-center h-auto relative z-10">
            {navItem.map(({ id, slug, name }, index) => (
              <li
                key={id}
                className="flex justify-center items-center h-full"
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
              >
                <Link
                  href={slug}
                  className="uppercase text-sm px-4 py-1 text-white"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <div
            className="absolute top-0 left-0 bg-transparent pointer-events-none opacity-0 transition-all duration-300 ease-out rounded-sm"
            ref={highlightRef}
          ></div>
        </nav>
      </footer>
    </>
  );
}
