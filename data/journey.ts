export type Entry = {
  id: string
  date: string // ISO date, or just a year/month if that's all we know
  kind: 'Life' | 'Build' | 'Writing' | 'Journal'
  title: string
  text: string
  href: string
  action: string
}

export const cloudRepo = 'https://github.com/SUSHANK001-ops/CloudNativeOps'

export const focus = {
  updated: '2026-12-21',
  building: 'I’m tracing the path from a code change to a running Kubernetes workload in CloudNativeOps.',
  sharing: 'I’m making short videos about cloud computing. My goal is to explain each idea in a minute or two, without assuming you already know a particular cloud provider.',
  question: 'What happens to a request when one of the services it depends on goes offline?',
}

export const milestones: Entry[] = [
  {
    id: 'open-source', date: '2026-12-20', kind: 'Build',
    title: 'Opening up CloudNativeOps',
    text: 'I added an MIT license so someone else can take the deployment setup, change it and use it in their own lab.',
    href: cloudRepo + '/commit/05e4b0aa51a9775f93f06a8ae3d3e381e85ca456', action: 'See the license change',
  },
  {
    id: 'docker-workspaces', date: '2026-12-14', kind: 'Build',
    title: 'The missing workspace in my Docker build',
    text: 'My container build needed dependencies from the workspace root as well as the service. I made that explicit in the npm install step across the Dockerfiles.',
    href: cloudRepo + '/commit/0ad6fdd1d66bd56f30e9b9ed822169b3b2c73ca1', action: 'Read the Dockerfile changes',
  },
  {
    id: 'mentorship', date: '2026-04', kind: 'Life',
    title: 'Finishing the Global Mentorship Initiative',
    text: 'Alongside my IT coursework, I completed a mentorship program focused on the transition from university into work.',
    href: '/about', action: 'More about me',
  },
  {
    id: 'internship', date: '2025-08', kind: 'Life',
    title: 'Joining CYBIT as a remote web development intern',
    text: 'I worked on React interfaces and API integration. The work also involved reviewing changes with a team and delivering them in sprints.',
    href: '/#experience', action: 'Work experience',
  },
  {
    id: 'university', date: '2024', kind: 'Life',
    title: 'Starting my IT degree',
    text: 'I came to university with an interest in computers that started around grade ten. Programming gave me a way to turn that curiosity into working software.',
    href: '/projects', action: 'See what I built',
  },
]
