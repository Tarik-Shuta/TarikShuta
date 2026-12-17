import barbershopDashboard from './assets/barbershop-dashboard.webp'
import barbershopHome from './assets/barbershop-home.webp'
import barbershopProfile from './assets/barbershop-profile.webp'
import barbershopSlots from './assets/barbershop-slots.webp'
import eclubsHome from './assets/eclubs-home.webp'
import eclubsPlan from './assets/eclubs-plan.webp'
import eclubsReports from './assets/eclubs-reports.webp'
import openworldVideo from './assets/openworld.mp4'
import openworldPoster from './assets/openworld.webp'
import urbanmoveFleet from './assets/urbanmove-fleet.webp'
import urbanmoveHome from './assets/urbanmove-home.webp'
import urbanmoveProfile from './assets/urbanmove-profile.webp'
import urbanmoveRide from './assets/urbanmove-ride.webp'

export type Media = {
  src: string
  alt: string
  width: number
  height: number
  /** When set, src is the poster of this clip. */
  video?: string
  /** Phone screenshots sit side by side. */
  phone?: boolean
}

export type Project = {
  /** Section anchor, and the name of its colour world in App.css. */
  id: string
  name: string
  summary: string
  description: string
  details: { title: string; text: string }[]
  stack: string
  links: { label: string; href: string }[]
  note?: string
  /** Full-width picture that opens the section. */
  lead?: Media
  media: Media[]
}

export const projects: Project[] = [
  {
    id: 'barbershop',
    name: 'Urban Barbershop',
    summary: 'Online booking for a barbershop, live on the web.',
    description:
      'Customers pick a barber, a service and a free half-hour slot. Barbers run their day from a dashboard, where they accept requests, add walk-ins, block time off and set their weekly hours. The interface is in Bosnian, because the shop is in Bosnia and Herzegovina.',
    details: [
      {
        title: 'No double bookings',
        text: 'Two people can tap the same slot at the same moment. A database lock lets one booking through, and the other person is told the slot is taken.',
      },
      {
        title: 'Always on shop time',
        text: 'Opening hours and dates follow Sarajevo time wherever the visitor is, including when the clocks change.',
      },
      {
        title: 'Tested from click to database',
        text: 'Automated tests follow one appointment from request to cancellation, and run on every push.',
      },
    ],
    stack: 'React, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, Prisma, Playwright',
    links: [
      { label: 'Open the live site', href: 'https://urban-barbershop.onrender.com' },
      { label: 'View the code', href: 'https://github.com/Tarik-Shuta/BarbershopWebsite' },
    ],
    note: 'The login page has one-click demo accounts. After a quiet period, the first visit can take up to a minute to load.',
    lead: {
      src: barbershopHome,
      alt: 'Urban Barbershop home page: the headline “Stil počinje ovdje” over a photo of the shop, with a booking button.',
      width: 2000,
      height: 1250,
    },
    media: [
      {
        src: barbershopDashboard,
        alt: 'Barber dashboard showing one day as a timeline of confirmed appointments, with a notice about a cancelled one.',
        width: 1600,
        height: 1543,
      },
      {
        src: barbershopSlots,
        alt: 'Booking page on a phone: a row of days above a grid of half-hour slots, with past times greyed out.',
        width: 780,
        height: 1600,
        phone: true,
      },
      {
        src: barbershopProfile,
        alt: 'Customer profile on a phone, showing the next confirmed appointment at 16:00.',
        width: 780,
        height: 1600,
        phone: true,
      },
    ],
  },
  {
    id: 'urbanmove',
    name: 'Urban Move',
    summary: 'Electric scooter rental for Sarajevo, live on the web.',
    description:
      'Riders find a scooter on a live map, unlock it, and pay by the minute. They can park in any of nine zones, then get a receipt and a history of every ride. Administrators manage the fleet, the rides and the users, and see revenue at a glance.',
    details: [
      {
        title: 'One scooter, one rider',
        text: 'Starting a ride locks the rider and the scooter in the database, so two people can’t unlock the same one. A test sends simultaneous requests to check it.',
      },
      {
        title: 'The server sets the price',
        text: 'The browser only shows an estimate. The final cost comes from the scooter’s own rate and every started minute.',
      },
      {
        title: 'Low batteries leave the map',
        text: 'A scooter that ends a ride below 15% goes to maintenance until an administrator charges it.',
      },
    ],
    stack: 'React, TypeScript, Tailwind CSS, Mapbox, Node.js, Express, TypeORM, PostgreSQL',
    links: [
      { label: 'Open the live site', href: 'https://urban-move.onrender.com' },
      { label: 'View the code', href: 'https://github.com/Tarik-Shuta/E-Scooter-Rental-Website' },
    ],
    note: 'The login page has one-click demo accounts for a rider and an administrator. After a quiet period, the first visit can take up to a minute to load.',
    lead: {
      src: urbanmoveHome,
      alt: 'Urban Move home page: the headline “Cross Sarajevo without the traffic” beside an electric scooter on a blue background.',
      width: 2000,
      height: 1250,
    },
    media: [
      {
        src: urbanmoveFleet,
        alt: 'Admin fleet table listing scooters with their zone, battery level, price per minute and status.',
        width: 1600,
        height: 1000,
      },
      {
        src: urbanmoveRide,
        alt: 'Active ride on a phone: a map of parking zones above a timer at 01:51, the cost so far and an End ride button.',
        width: 780,
        height: 1600,
        phone: true,
      },
      {
        src: urbanmoveProfile,
        alt: 'Rider account on a phone, with total rides, time and money spent above a list of past trips.',
        width: 780,
        height: 1600,
        phone: true,
      },
    ],
  },
  {
    id: 'eclubs',
    name: 'EClubs',
    summary: 'One place for student clubs to plan, meet and report.',
    description:
      'Professors and students use EClubs to keep track of attendance, plan activities and find club information. I worked on the frontend with three other contributors.',
    details: [
      {
        title: 'Attendance and work plans',
        text: 'Each club has pages for who showed up, what is planned and when it is due.',
      },
      {
        title: 'Reports for the school',
        text: 'Attendance and activity are gathered into monthly reports.',
      },
    ],
    stack: 'Vue, Tailwind CSS, PrimeVue, Pinia',
    links: [{ label: 'View the code', href: 'https://github.com/VenomTS/EClubs-Frontend' }],
    media: [
      {
        src: eclubsHome,
        alt: 'EClubs home page with cards for the coding, gaming, art and fitness clubs.',
        width: 1600,
        height: 1105,
      },
      {
        src: eclubsReports,
        alt: 'EClubs reports page with totals for classes, attendance and activities above a list of monthly reports.',
        width: 1600,
        height: 1105,
      },
      {
        src: eclubsPlan,
        alt: 'EClubs work plan page listing two activities for March with their status and due date.',
        width: 1600,
        height: 1105,
      },
    ],
  },
  {
    id: 'openworld',
    name: 'Openworld',
    summary: 'A parkour game that runs in the browser. Still in progress.',
    description:
      'A wooden mannequin sprints, slides, rolls and climbs through a test level. I am getting the movement right first; the world, and other players, come after that.',
    details: [
      {
        title: 'Movement that forgives',
        text: 'Jumps still count when you press a moment too early or too late, and hard landings turn into a roll.',
      },
      {
        title: 'Climbing that touches the wall',
        text: 'Hands and feet are corrected after every physics step, so they rest on the ledge and not inside it.',
      },
    ],
    stack: 'Three.js, React Three Fiber, Rapier physics, TypeScript, Blender',
    links: [],
    lead: {
      src: openworldPoster,
      video: openworldVideo,
      alt: 'Gameplay: a wooden mannequin runs past coloured blocks on a green field, slides in a cloud of dust and jumps.',
      width: 1280,
      height: 720,
    },
    media: [],
  },
]

export const email = 'tariksuta4@gmail.com'

export const contactLinks = [
  { label: 'My CV (PDF)', href: `${import.meta.env.BASE_URL}Tarik_%C5%A0uta_CV_updated.pdf` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tarik-%C5%A1uta-003b7b291/' },
  { label: 'GitHub', href: 'https://github.com/Tarik-Shuta' },
]
