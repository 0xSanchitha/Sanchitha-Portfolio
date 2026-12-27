import { socialLinks } from '@/data/socialLinks'

const Footer = () => (
  <footer className="flex flex-wrap justify-center gap-6 px-6 py-8 text-sm font-medium text-midnight/75">
    <span>© {new Date().getFullYear()} Sanchitha Maduranga</span>
    {socialLinks.map((link) => (
      <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-deep-teal">
        {link.name}
      </a>
    ))}
  </footer>
)

export default Footer
