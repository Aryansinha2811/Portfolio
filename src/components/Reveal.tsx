import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

export default function Reveal({ children, className = '' }: Props) {
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect() // animate only once
                }
            },
            { threshold: 0.15 },
        )

        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            className={`transition duration-700 ease-out ${visible ? '' : 'max-md:motion-safe:translate-y-12 max-md:motion-safe:opacity-0'
                } ${className}`}
        >
            {children}
        </div>
    )
}