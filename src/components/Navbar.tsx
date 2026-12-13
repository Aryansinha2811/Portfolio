import { FaGithub } from 'react-icons/fa'
import { links, navItems } from '../data'

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-ink/10 bg-white">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 font-mono text-md font-bold uppercase tracking-wider">
                <ul className="flex">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <a href={item.href} className="block px-3 py-2 hover:bg-lime-brand">
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="ml-auto flex items-center gap-3">
                    <a
                        href={links.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="order-last border-2 border-ink p-1.5 hover:bg-ink hover:text-paper sm:order-none sm:px-3"
                    >
                        <FaGithub className="h-5 w-5 sm:hidden" aria-hidden="true" />
                        <span className="hidden sm:inline">GitHub</span>
                    </a>
                    {links.leetcode && (
                        <a href={links.leetcode} target="_blank" rel="noreferrer" className="hover:text-indigo-brand">
                            LeetCode
                        </a>
                    )}
                    <a
                        href="#contact"
                        className="hidden border-2 border-ink px-3 py-1.5 hover:bg-ink hover:text-paper sm:block"
                    >
                        Contact
                    </a>
                </div>
            </nav>
        </header>
    )
}