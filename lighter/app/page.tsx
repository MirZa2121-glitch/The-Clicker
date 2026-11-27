'use client';

import Link from "next/link";
import Header from "./components/header";
import { useLanguage } from "./components/language";
import { useGameData } from "./modules/gameStore";
import './globals.css';

export default function Home() {
  const { text } = useLanguage();
  const { points } = useGameData();

  const nav_item = [
    {id: 1, IMG: '/assets/img/icon/play.svg', name: text.play, href: '/play'},
  ]

  return (
    <>
    <Header/>
      <main className="flex flex-1 items-center justify-center py-8 sm:py-12">
        <div className="w-full px-4 lg:max-w-7xl">
          <p className="text-center text-xl font-bold">{text.points}: {points}</p>
          <ul className="mx-auto w-fit">
            {nav_item.map((navs) => (
              <li key={navs.id}>
                <Link
                  href={navs.href}
                  className="my-4 flex h-14 w-40 items-center font-bold justify-baseline text-center text-[35px] hover:scale-[1.1] duration-150 sm:w-48 sm:text-[50px]"
                >
                  <img 
                  src={navs.IMG}
                  alt=""
                  className="w-20"/>
                  {navs.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
