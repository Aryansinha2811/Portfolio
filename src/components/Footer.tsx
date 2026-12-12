export default function Footer() {
    return (
        <footer className="border-t border-ink/10 bg-white">
            <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-4 font-mono text-xs uppercase tracking-wider">
                <p>© {new Date().getFullYear()} Aryan Sinha</p>
                <a href="#home" className="font-bold hover:text-indigo-brand">
                    Back to top ↑
                </a>
            </div>
        </footer>
    )
}