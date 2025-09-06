// Portfolio project data - replace with real database in production

export interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  aspectRatio: "portrait" | "landscape" | "square"
  featured: boolean
  year: string
  technologies: string[]
  createdAt: string
  updatedAt: string
}

// Sample portfolio projects for demo purposes
const initialPortfolioProjects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack e-commerce platform with React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, and payment integration.",
    image: "/api/placeholder/400/300",
    aspectRatio: "landscape",
    featured: true,
    year: "2024",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Mobile Fitness App",
    category: "Mobile Development",
    description: "React Native fitness tracking app with workout plans, progress tracking, and social features. Integrated with health APIs and wearable devices.",
    image: "/api/placeholder/300/400",
    aspectRatio: "portrait",
    featured: true,
    year: "2024",
    technologies: ["React Native", "Firebase", "HealthKit", "Redux"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 3,
    title: "AI Dashboard",
    category: "Data Visualization",
    description: "Interactive dashboard for AI model monitoring and analytics. Built with D3.js and Python backend for real-time data processing.",
    image: "/api/placeholder/400/400",
    aspectRatio: "square",
    featured: false,
    year: "2023",
    technologies: ["D3.js", "Python", "FastAPI", "PostgreSQL"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 4,
    title: "Cloud Infrastructure",
    category: "DevOps",
    description: "Scalable cloud infrastructure setup using Terraform and AWS. Includes CI/CD pipelines, monitoring, and automated deployment.",
    image: "/api/placeholder/400/300",
    aspectRatio: "landscape",
    featured: false,
    year: "2023",
    technologies: ["AWS", "Terraform", "Docker", "Kubernetes"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 5,
    title: "Design System",
    category: "UI/UX Design",
    description: "Comprehensive design system with reusable components, style guides, and documentation. Built with Storybook and Figma integration.",
    image: "/api/placeholder/300/400",
    aspectRatio: "portrait",
    featured: true,
    year: "2024",
    technologies: ["Figma", "Storybook", "TypeScript", "Sass"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 6,
    title: "Blockchain dApp",
    category: "Web3",
    description: "Decentralized application for NFT marketplace with smart contracts, wallet integration, and IPFS storage.",
    image: "/api/placeholder/400/400",
    aspectRatio: "square",
    featured: false,
    year: "2023",
    technologies: ["Solidity", "React", "Web3.js", "IPFS"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

// Keep projects in memory for now - switch to database later
let projectsStore: Project[] = [...initialPortfolioProjects]

export class ProjectsService {
  static async getAllProjects(): Promise<Project[]> {
    return [...projectsStore]
  }

  static async getProjectById(id: number): Promise<Project | null> {
    return projectsStore.find(p => p.id === id) || null
  }

  static async createProject(projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    const newProject: Project = {
      ...projectData,
      id: Math.max(...projectsStore.map(p => p.id), 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    projectsStore.push(newProject)
    return newProject
  }

  static async updateProject(id: number, updates: Partial<Omit<Project, 'id' | 'createdAt'>>): Promise<Project | null> {
    const index = projectsStore.findIndex(p => p.id === id)
    if (index === -1) {
      return null
    }

    projectsStore[index] = {
      ...projectsStore[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    return projectsStore[index]
  }

  static async deleteProject(id: number): Promise<boolean> {
    const index = projectsStore.findIndex(p => p.id === id)
    if (index === -1) {
      return false
    }

    projectsStore.splice(index, 1)
    return true
  }

  static async reorderProjects(orderedIds: number[]): Promise<Project[]> {
    const orderedProjects: Project[] = []
    
    for (const id of orderedIds) {
      const project = projectsStore.find(p => p.id === id)
      if (project) {
        orderedProjects.push(project)
      }
    }
    
    // Add any projects not in the ordered list
    const missingProjects = projectsStore.filter(p => !orderedIds.includes(p.id))
    orderedProjects.push(...missingProjects)
    
    projectsStore = orderedProjects
    return [...projectsStore]
  }
}

export { initialPortfolioProjects }
