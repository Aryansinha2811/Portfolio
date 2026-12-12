import me from './assets/Me.jpg'
import Me2 from './assets/Me2.webp'
import focusforge from './assets/Focus-Forge.png'
import RKA from './assets/RKA.png'
import JE from './assets/Jyoti-Engineering.png'



export const links = {
    github: 'https://github.com/Aryansinha2811',
    linkedin: 'https://www.linkedin.com/in/aryan-sinha-7157a2271/',
    leetcode: '', // paste your LeetCode profile link here
    resume: '/resume.pdf', // put resume.pdf inside the public folder
    email: 'sinhaaryan622@gmail.com',
}

export const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
]

export const photo = me
export const photo2 = Me2

export type Project = {
    title: string
    summary: string
    tags: string[]
    image?: string // import a screenshot above and use it here
    code?: string // GitHub link
    live?: string // deployed site link
}

export const featured: Project[] = [
    {
        title: 'FocusForge',
        summary:
            'A neo-brutalist productivity app with login, a study timer, tasks, notes and analytics.',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
        code: 'https://github.com/Aryansinha2811/FocusForge',
        image: focusforge,
        live: 'https://focus-forge-dusky.vercel.app/',
    },
    {
        title: 'Spring Boot project',
        summary: 'Currently building: a backend with Java, Spring Boot and PostgreSQL.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL'],
    },
    {
        title: 'RKA-Studios',
        summary: 'Currently building: a backend with Java, Spring Boot and PostgreSQL.',
        tags: ['Typescript', 'Tailwind CSS', 'React'],
        image: RKA,
        live:'https://rka-studio-two.vercel.app/'
    },
    {
        title: 'Jyoti Engineering',
        summary: 'Corporate website for a fabrication company in New Delhi.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
        image: JE,
        live:'https://jyotiengineering.vercel.app/'
    },
]

export const clientWork: Project[] = [
    {
        title: 'RKA Studio',
        summary: 'Portfolio site for a creative branding agency.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
        image: RKA,
        live:'https://rka-studio-two.vercel.app/'
    },
    {
        title: 'Jyoti Engineering',
        summary: 'Corporate website for a fabrication company in New Delhi.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
        image: JE,
        live:'https://jyotiengineering.vercel.app/'
    },
]