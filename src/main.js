import Alpine from 'alpinejs'
import {
  createIcons, Menu, ArrowUpRight, ArrowRight, Database, Blocks,
  ShieldCheck, PanelsTopLeft, BriefcaseBusiness, Globe2, Smartphone,
  LayoutDashboard, CheckSquare, Users, Settings, Search, PencilRuler,
  Code2, Rocket, Plus, Send, Workflow, Wrench,
} from 'lucide'

window.Alpine = Alpine
Alpine.start()
createIcons({ icons: {
  Menu, ArrowUpRight, ArrowRight, Database, Blocks, ShieldCheck,
  PanelsTopLeft, BriefcaseBusiness, Globe2, Smartphone,
  LayoutDashboard, CheckSquare, Users, Settings, Search, PencilRuler,
  Code2, Rocket, Plus, Send, Workflow, Wrench,
} })

const currentPath = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
document.querySelectorAll('.main-nav a[href]').forEach((link) => {
  const linkPath = new URL(link.href).pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
  if (linkPath === currentPath) {
    link.classList.add('is-active')
    link.setAttribute('aria-current', 'page')
  }
})

const contactForm = document.querySelector('#contact-form')
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData = new FormData(contactForm)
    const message = [
      'Halo AgsaCiptaSolusi,',
      '',
      `Nama: ${formData.get('name')}`,
      `Perusahaan/Organisasi: ${formData.get('company') || '-'}`,
      `Email: ${formData.get('email')}`,
      `Jenis kebutuhan: ${formData.get('type')}`,
      '',
      `Cerita proyek: ${formData.get('message')}`,
    ].join('\n')

    window.open(`https://wa.me/6285756184587?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  })
}
