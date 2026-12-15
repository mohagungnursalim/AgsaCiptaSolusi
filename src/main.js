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
