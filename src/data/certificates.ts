export interface Certificate {
  title: string
  issuer: string
  link?: string
}

export const certificates: Certificate[] = [
  {
    title: 'Software Development Internship Certificate',
    issuer: 'OurSelfStudy',
    link: 'https://drive.google.com/file/d/1E7s4aLBqaUsNPjLHgD_2326DhFrJqFD-/view?usp=drive_link',
  },
  {
    title: 'Full-Stack Web Development (MERN)',
    issuer: 'Apna College',
  },
  {
    title: 'Learn Java: Basics to Advanced',
    issuer: 'Udemy — Shrayansh Jain',
  },
]
