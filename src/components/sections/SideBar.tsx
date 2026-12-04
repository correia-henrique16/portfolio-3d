import GitHubIcon from '../../assets/social/github.svg?react'
import InstagramIcon from '../../assets/social/instagram.svg?react'
import LinkedinIcon from '../../assets/social/linkedin.svg?react'
import EmailIcon from '../../assets/social/email.svg?react'
import { useSectionInView } from '../../hooks/useSectionInView'

const socials = [
    { label: 'GitHub', href: 'https://github.com/correia-henrique16', icon: <GitHubIcon /> },
    { label: 'Instagram', href: 'https://www.instagram.com/pilhoo_/', icon: <InstagramIcon /> },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/henrique-correia-a0633a313/', icon: <LinkedinIcon /> },
    { label: 'Email', href: 'mailto:correiahenrique8@gmail.com', icon: <EmailIcon /> },
]

export function Sidebar() {
    const hidden = useSectionInView('projects')
    
    return (
        <aside className={`fixed bottom-0 left-0 z-10 flex flex-col items-center gap-6 px-6 pb-8 transition-all duration-300 ${
            hidden ? 'pointer-events-none -translate-x-full opacity-0' : ''
        }`}>
            
            {socials.map(({ label, href, icon }) => (
                <a
                key={label}
                href={href}
                target='_blank'
                rel='noreferrer'
                aria-label={label}
                className='text-text1 transition-colors hover:text-highlight [&>svg]:h-7 [&>svg]:w-7'
                >
                {icon}
                </a>
            ))}

        </aside>
  )
}