import Experience from '../../components/Experience'
import { profile } from '../../data/profile'

export const metadata = {
  title: 'Experience | Sonu Daryani',
  description: '~3 years across AI agents, recruitment, fintech, scheduling, and SaaS. Career timeline.',
}

export default function ExperiencePage() {
  return <Experience profile={profile} />
}
