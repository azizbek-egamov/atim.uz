import hall from './assets/img/datacenter-hall.jpg'
import campus from './assets/img/campus-aerial.jpg'
import building from './assets/img/datacenter-building.jpg'
import office from './assets/img/office-building.jpg'
import videoPoster from './assets/img/video-poster.jpg'
import certReg from './assets/img/cert-registration.jpg'
import certIt from './assets/img/cert-itpark.jpg'
import galleryReplace from './assets/img/IMG_20261102_213401_617.jpg'

export const PHONES = [
  { label: '+998 91 269 59 59', href: 'tel:+998912695959' },
  { label: '+998 77 167 69 69', href: 'tel:+998771676969' },
]

export const EMAILS = [
  { address: 'info@atim.uz', role: 'email_info' },
]

export const NAV = [
  { id: 'about', key: 'nav_about' },
  { id: 'projects', key: 'nav_projects' },
  { id: 'ai-clients', key: 'nav_ai_clients' },
  { id: 'roadmap', key: 'nav_roadmap' },
  { id: 'certificates', key: 'nav_certs' },
  { id: 'partners', key: 'nav_partners' },
  { id: 'contact', key: 'nav_contact' },
]

export const SLIDES = [
  { img: hall, caption: 'slide_hall', altKey: 'p1_alt' },
  { img: campus, caption: 'slide_campus', altKey: 'p3_alt' },
  { img: office, caption: 'slide_office', altKey: 'about_photo_alt' },
]

export const PROJECTS = [
  { id: 'p1', noKey: 'p1_no', titleKey: 'p1_title', textKey: 'p1', statusKey: 'status_p1', altKey: 'p1_alt', img: hall },
  { id: 'p2', noKey: 'p2_no', titleKey: 'p2_title', textKey: 'p2', statusKey: 'status_p2', altKey: 'p2_alt', img: building },
  { id: 'p3', noKey: 'p3_no', titleKey: 'p3_title', textKey: 'p3', statusKey: 'status_p3', altKey: 'p3_alt', img: campus },
  { id: 'p4', noKey: 'p4_no', titleKey: 'p4_title', textKey: 'p4', statusKey: 'status_p4', altKey: 'p4_alt', isDiagram: true },
  { id: 'p5', noKey: 'p5_no', titleKey: 'p5_title', textKey: 'p5', statusKey: 'status_p5', isVisual: true },
]

export const GALLERY = [
  { img: campus, caption: 'slide_campus' },
  { img: building, caption: 'g_building' },
  { img: hall, caption: 'slide_hall' },
  { img: galleryReplace, caption: 'slide_office' },
]

export const ROADMAP = [
  { id: 'r1', titleKey: 'r1_title', textKey: 'r1', tagKey: 'r1_tag' },
  { id: 'r2', titleKey: 'r2_title', textKey: 'r2', tagKey: 'r2_tag', highlight: true },
  { id: 'r3', titleKey: 'r3_title', textKey: 'r3', tagKey: 'r3_tag' },
  { id: 'r4', titleKey: 'r4_title', textKey: 'r4', tagKey: 'r4_tag' },
  { id: 'r5', titleKey: 'r5_title', textKey: 'r5', tagKey: 'r5_tag' },
]

export const CERTS = [
  { title: 'doc_reg', meta: 'cert_reg_meta', altKey: 'cert_reg_alt', img: certReg },
  { title: 'doc_it', meta: 'cert_it_meta', altKey: 'cert_it_alt', img: certIt },
]

export const VIDEO = {
  src: `${import.meta.env.BASE_URL}media/atim-turtkul-video.mp4`,
  poster: videoPoster,
}
