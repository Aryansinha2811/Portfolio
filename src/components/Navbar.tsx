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

                <div className="flex items-center gap-3">
                    <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-indigo-brand">
                        GitHub
                    </a>
                    {links.leetcode && (
                        <a href={links.leetcode} target="_blank" rel="noreferrer" className="hover:text-indigo-brand">
                            LeetCode
                        </a>
                    )}
                    <a
                        href="#contact"
                        className="border-2 border-ink px-3 py-1.5 hover:bg-ink hover:text-paper"
                    >
                        Contact
                    </a>
                </div>
            </nav>
        </header>
    )
}