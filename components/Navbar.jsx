import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "../config/site";

export default function Navbar() {
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    if (!navbar) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setNavbar(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navbar]);

  return (
    <header>
      <nav
        aria-label="Primary"
        className="w-full bg-primary_black bg-opacity-90 backdrop-blur-sm shadow font-fira fixed top-0 z-10"
      >
        <div className="justify-between py-2 px-4 mx-auto lg:max-w-7xl md:items-center md:flex md:px-8">
          <div>
            <div className="flex items-center justify-between md:block">
              <Link href="/#top" onClick={() => setNavbar(false)}>
                <Image
                  src="/7.svg"
                  alt={`${siteConfig.name} logo`}
                  width={48}
                  height={48}
                />
              </Link>
              <div className="md:hidden">
                <button
                  type="button"
                  aria-label={navbar ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={navbar}
                  aria-controls="primary-navigation"
                  className="p-2 text-white rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary_yellow"
                  onClick={() => setNavbar(!navbar)}
                >
                  {navbar ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
          <div>
            <div
              id="primary-navigation"
              className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${
                navbar ? "block" : "hidden"
              }`}
            >
              <ul className="items-center justify-center space-y-8 md:flex md:space-x-6 md:space-y-0">
                {siteConfig.navItems.map((item) => (
                  <li
                    key={item.href}
                    className="text-white hover:text-primary_yellow transition-colors ease-in-out duration-300"
                  >
                    <Link href={item.href} onClick={() => setNavbar(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
