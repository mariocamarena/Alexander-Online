import { NextRequest, NextResponse } from 'next/server'
import { withAdminAuth } from '@/lib/auth/middleware'
import { ProjectsService, type Project } from '@/lib/data/projects'

// GET - Get all projects
export const GET = withAdminAuth(async (request: NextRequest) => {
  try {
    const projects = await ProjectsService.getAllProjects()
    return NextResponse.json({ projects }, { status: 200 })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
})

// POST - Create new project
export const POST = withAdminAuth(async (request: NextRequest) => {
  try {
    const body = await request.json()
    const {
      title,
      category,
      description,
      aspectRatio,
      featured,
      year,
      technologies
    } = body

    // Validate required fields
    if (!title || !category || !description) {
      return NextResponse.json(
        { error: 'Title, category, and description are required' },
        { status: 400 }
      )
    }

    // Validate aspect ratio
    if (!['portrait', 'landscape', 'square'].includes(aspectRatio)) {
      return NextResponse.json(
        { error: 'Invalid aspect ratio' },
        { status: 400 }
      )
    }

    const projectData = {
      title: String(title).trim(),
      category: String(category).trim(),
      description: String(description).trim(),
      image: '/api/placeholder/400/400', // Default placeholder
      aspectRatio: aspectRatio as 'portrait' | 'landscape' | 'square',
      featured: Boolean(featured),
      year: String(year || new Date().getFullYear()),
      technologies: Array.isArray(technologies) ? technologies : []
    }

    const newProject = await ProjectsService.createProject(projectData)
    
    return NextResponse.json(
      { 
        message: 'Project created successfully',
        project: newProject
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
})

// PUT - Update project order
export const PUT = withAdminAuth(async (request: NextRequest) => {
  try {
    const body = await request.json()
    const { orderedIds } = body

    if (!Array.isArray(orderedIds)) {
      return NextResponse.json(
        { error: 'orderedIds must be an array' },
        { status: 400 }
      )
    }

    const reorderedProjects = await ProjectsService.reorderProjects(orderedIds)
    
    return NextResponse.json(
      { 
        message: 'Projects reordered successfully',
        projects: reorderedProjects
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error reordering projects:', error)
    return NextResponse.json(
      { error: 'Failed to reorder projects' },
      { status: 500 }
    )
  }
})
